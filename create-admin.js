import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function createAdmin() {
  try {
    console.log('Calling supabase.auth.signUp...');
    const { data, error } = await supabase.auth.signUp({
      email: 'amanbam6040@gmail.com',
      password: 'amanbam6040@',
    });
    console.log('Supabase response received.');

    if (error) {
      console.error('Error creating admin:', error.message, error);
      return;
    }

    console.log('Admin user created successfully!');
    console.log('User ID:', data.user?.id);
    console.log('Email:', data.user?.email);
    console.log('Please check your email to confirm the account.');
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

createAdmin().then(() => console.log('Script finished.'));
