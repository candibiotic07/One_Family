// Supabase Configuration File
// Replace the placeholder values with your actual Supabase credentials

// 🔧 SETUP INSTRUCTIONS:
// 1. Go to your Supabase dashboard (https://supabase.com/dashboard)
// 2. Select your project
// 3. Go to Settings → API
// 4. Copy your Project URL and anon public key
// 5. Replace the values below

const SUPABASE_CONFIG = {
    // Your Supabase project URL (found in Settings → API)
    url: 'YOUR_SUPABASE_URL_HERE',
    
    // Your Supabase anon key (found in Settings → API)
    // ⚠️ Use the "anon" key, NOT the "service_role" key!
    anonKey: 'YOUR_SUPABASE_ANON_KEY_HERE'
};

// Initialize Supabase client
let supabaseClient = null;

function initializeSupabase() {
    if (typeof supabase === 'undefined') {
        console.error('Supabase library not loaded. Make sure to include the CDN script.');
        return false;
    }
    
    if (SUPABASE_CONFIG.url === 'YOUR_SUPABASE_URL_HERE' || 
        SUPABASE_CONFIG.anonKey === 'YOUR_SUPABASE_ANON_KEY_HERE') {
        console.error('Please configure your Supabase credentials in supabase-config.js');
        return false;
    }
    
    try {
        supabaseClient = supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
        console.log('✅ Supabase client initialized successfully');
        return true;
    } catch (error) {
        console.error('❌ Failed to initialize Supabase client:', error);
        return false;
    }
}

// Helper function to get the Supabase client
function getSupabaseClient() {
    if (!supabaseClient) {
        if (!initializeSupabase()) {
            throw new Error('Supabase client not initialized. Check your configuration.');
        }
    }
    return supabaseClient;
}

// Test function to verify connection
async function testSupabaseConnection() {
    try {
        const client = getSupabaseClient();
        const { data, error } = await client
            .from('family_members')
            .select('count')
            .limit(1);
        
        if (error) {
            console.error('❌ Supabase connection test failed:', error);
            return false;
        }
        
        console.log('✅ Supabase connection test successful');
        return true;
    } catch (error) {
        console.error('❌ Supabase connection test error:', error);
        return false;
    }
}

// Export configuration for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SUPABASE_CONFIG,
        initializeSupabase,
        getSupabaseClient,
        testSupabaseConnection
    };
} 