/// <reference types="https://esm.sh/@supabase/functions-js/src/edge-runtime.d.ts" />

import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

// Simple logger setup
const logger = {
  info: (message: string) => console.log(`[INFO] ${new Date().toISOString()}: ${message}`),
  error: (message: string) => console.error(`[ERROR] ${new Date().toISOString()}: ${message}`),
  warn: (message: string) => console.warn(`[WARN] ${new Date().toISOString()}: ${message}`)
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface AppointmentRequest {
  name: string;
  phone: string;
  email: string;
  treatment: string;
  preferred_date: string;
  preferred_time: string;
  message?: string;
}

async function sendEmail(to: string[], subject: string, html: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: "Elite Dental <onboarding@resend.dev>",
      to,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    console.error("Resend error:", error);
    throw new Error(`Failed to send email: ${error}`);
  }

  return res.json();
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { name, phone, email, treatment, preferred_date, preferred_time, message }: AppointmentRequest = await req.json();

    // Log the request
    logger.info(`Request received: ${req.method} ${req.url}`);

    // Validate inputs
    if (!name || name.length > 100) {
      throw new Error("Invalid name");
    }
    if (!phone || !/^[0-9+\-\s]{10,15}$/.test(phone.replace(/\s/g, ''))) {
      throw new Error("Invalid phone number");
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Invalid email");
    }
    if (!treatment) {
      throw new Error("Treatment is required");
    }
    if (!preferred_date) {
      throw new Error("Date is required");
    }
    if (!preferred_time) {
      throw new Error("Time is required");
    }

    // Save to database
    const { data: appointment, error: dbError } = await supabase
      .from("appointments")
      .insert({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        treatment,
        preferred_date,
        preferred_time,
        message: message?.trim() || null,
        status: "pending",
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      throw new Error("Failed to save appointment");
    }

    console.log("Appointment saved:", appointment);

    // Try to send emails but don't fail if they don't work
    // (Resend requires domain verification for production emails)
    let emailsSent = false;
    
    try {
      // Format date for email
      const formattedDate = new Date(preferred_date).toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      // Send notification email to clinic
      const adminEmailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #1a2744, #2a3a5c); padding: 30px; border-radius: 10px 10px 0 0;">
            <h1 style="color: #D4AF37; margin: 0; font-size: 24px;">New Appointment Booking</h1>
            <p style="color: #F5F5DC; margin: 10px 0 0 0;">Elite Dental Hospital</p>
          </div>
          
          <div style="background: #f8f8f8; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #1a2744; margin-top: 0;">Patient Details</h2>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; color: #666;">Name:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; font-weight: bold; color: #1a2744;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; color: #666;">Phone:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; font-weight: bold; color: #1a2744;">
                  <a href="tel:${phone}" style="color: #1a2744;">${phone}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; color: #666;">Email:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; font-weight: bold; color: #1a2744;">
                  <a href="mailto:${email}" style="color: #1a2744;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; color: #666;">Treatment:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; font-weight: bold; color: #D4AF37;">${treatment}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; color: #666;">Preferred Date:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; font-weight: bold; color: #1a2744;">${formattedDate}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; color: #666;">Preferred Time:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #ddd; font-weight: bold; color: #1a2744;">${preferred_time}</td>
              </tr>
              ${message ? `
              <tr>
                <td style="padding: 10px 0; color: #666;">Message:</td>
                <td style="padding: 10px 0; color: #1a2744;">${message}</td>
              </tr>
              ` : ''}
            </table>
            
            <div style="margin-top: 20px; padding: 15px; background: #e8f4e8; border-radius: 8px;">
              <p style="margin: 0; color: #2e7d32;">
                <strong>Quick Actions:</strong><br>
                <a href="https://wa.me/91${phone.replace(/\D/g, '')}" style="color: #25D366; margin-right: 15px;">WhatsApp Patient</a>
                <a href="tel:${phone}" style="color: #1a2744;">Call Patient</a>
              </p>
            </div>
          </div>
        </div>
      `;

      await sendEmail(
        ["amanbam6040@gmail.com"],
        `🦷 New Appointment Booking - ${name}`,
        adminEmailHtml
      );

      console.log("Admin email sent");

      // Send confirmation email to patient
      const patientEmailHtml = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #1a2744, #2a3a5c); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
            <h1 style="color: #D4AF37; margin: 0; font-size: 28px;">Elite Dental Hospital</h1>
            <p style="color: #F5F5DC; margin: 10px 0 0 0;">Your Dream Smile Awaits</p>
          </div>
          
          <div style="background: #ffffff; padding: 30px; border: 1px solid #eee;">
            <h2 style="color: #1a2744; margin-top: 0;">Thank you, ${name}!</h2>
            <p style="color: #666; line-height: 1.6;">
              We have received your appointment request and our team will contact you within 24 hours to confirm your booking.
            </p>
            
            <div style="background: #f8f8f8; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #1a2744; margin-top: 0;">Your Appointment Details</h3>
              <p style="margin: 5px 0; color: #666;"><strong>Treatment:</strong> ${treatment}</p>
              <p style="margin: 5px 0; color: #666;"><strong>Preferred Date:</strong> ${formattedDate}</p>
              <p style="margin: 5px 0; color: #666;"><strong>Preferred Time:</strong> ${preferred_time}</p>
            </div>
            
            <div style="background: #D4AF37; padding: 20px; border-radius: 8px; text-align: center;">
              <p style="color: #1a2744; margin: 0; font-weight: bold;">
                Need immediate assistance?<br>
                <a href="tel:+919259269317" style="color: #1a2744; font-size: 18px;">+91 92592 69317</a>
              </p>
            </div>
          </div>
          
          <div style="background: #1a2744; padding: 20px; border-radius: 0 0 10px 10px; text-align: center;">
            <p style="color: #F5F5DC; margin: 0; font-size: 14px;">
              Elite Dental Hospital | ISO 9001:2015 Certified<br>
              <span style="color: #D4AF37;">India's No. 1 Dental Hospital</span>
            </p>
          </div>
        </div>
      `;

      await sendEmail(
        [email],
        "✨ Your Appointment Request - Elite Dental Hospital",
        patientEmailHtml
      );

      console.log("Patient email sent");
      emailsSent = true;
    } catch (emailError: any) {
      // Log email error but don't fail the request - appointment is already saved
      console.warn("Email sending failed (appointment still saved):", emailError.message);
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Appointment booked successfully",
        appointment_id: appointment.id 
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in book-appointment function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
