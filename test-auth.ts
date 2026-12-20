import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';

// This script creates a user. Use a disposable test project only.
async function test() {
    const { TEST_SUPABASE_URL, TEST_SUPABASE_ANON_KEY, TEST_EMAIL, TEST_PASSWORD } = process.env;
    if (!TEST_SUPABASE_URL || !TEST_SUPABASE_ANON_KEY || !TEST_EMAIL || !TEST_PASSWORD) {
        throw new Error('Missing test configuration');
    }
    const supabase = createClient(TEST_SUPABASE_URL, TEST_SUPABASE_ANON_KEY);
    const { error } = await supabase.auth.signUp({
        email: TEST_EMAIL,
        password: TEST_PASSWORD,
    });
    if (error) throw error;
    console.log('Test signup request accepted.');
}

test().catch(() => {
    console.error('Signup check failed. Check test configuration and project settings.');
    process.exitCode = 1;
});
