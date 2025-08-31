# 🚀 Supabase Setup Guide - Version 0.10

## Overview
This guide will walk you through setting up your first Supabase database for the Smith Family Website. By the end, you'll have a cloud database that can store and manage your family data professionally.

## Prerequisites
- Completed v0.09 (Deployment Preparation)
- Basic understanding of databases
- A GitHub account (recommended for Supabase signup)

## Step 1: Create Your Supabase Account

### 1.1 Sign Up
1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with GitHub (recommended) or email
4. Verify your email if required

### 1.2 Create Your First Project
1. Click "New Project"
2. **Organization:** Use your personal organization
3. **Project Name:** `smith-family-website`
4. **Database Password:** Create a strong password (save this!)
5. **Region:** Choose closest to your location
6. Click "Create new project"

⏱️ **Wait Time:** Project creation takes 2-3 minutes

## Step 2: Configure Your Database

### 2.1 Access the Dashboard
Once your project is ready:
1. You'll see the project dashboard
2. Note your **Project URL** (looks like: `https://abc123.supabase.co`)
3. Go to **Settings → API** to find your keys

### 2.2 Find Your API Keys
In Settings → API, you'll see:
- **Project URL:** `https://your-project-id.supabase.co`
- **anon public:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (use this one)
- **service_role:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (keep secret)

⚠️ **Important:** Use the "anon public" key for your website, never the service_role key!

## Step 3: Create Your Family Members Table

### 3.1 Access Table Editor
1. In your Supabase dashboard, click **"Table Editor"**
2. Click **"Create a new table"**
3. **Table name:** `family_members`
4. **Description:** "Stores family member information"

### 3.2 Configure Columns
Add these columns one by one:

| Column Name | Type | Settings |
|-------------|------|----------|
| `id` | `int8` | Primary Key, Auto-increment (already created) |
| `name` | `text` | Required |
| `relationship` | `text` | Required |
| `generation` | `text` | Required |
| `details` | `text` | Optional |
| `description` | `text` | Optional |
| `created_at` | `timestamptz` | Default: `now()` |
| `is_default` | `bool` | Default: `false` |

### 3.3 Column Creation Steps
For each column:
1. Click **"Add Column"**
2. Enter the **Name**
3. Select the **Type**
4. Set **Required** if needed
5. Set **Default Value** if specified
6. Click **"Save"**

## Step 4: Configure Security (Temporary)

### 4.1 Disable RLS for Learning
For this learning version, we'll temporarily disable Row Level Security:

1. In Table Editor, find your `family_members` table
2. Click the **shield icon** next to the table name
3. **Disable RLS** (we'll enable it properly in later versions)
4. Click **"Save"**

⚠️ **Note:** This is only for learning! In production, always use proper security.

## Step 5: Add Sample Data

### 5.1 Insert Family Members
In the Table Editor:
1. Click **"Insert row"**
2. Add your family members:

**Example Data:**
```
Row 1:
name: John Smith
relationship: Father
generation: parents
details: Born: 1975 | Software Engineer
description: Weekend barbecue master and photographer
is_default: true

Row 2:
name: Mary Smith
relationship: Mother
generation: parents
details: Born: 1977 | Elementary Teacher
description: Marathon runner and family coordinator
is_default: true

Row 3:
name: Sarah Smith
relationship: Daughter
generation: children
details: Born: 2016 | 3rd Grade
description: Art enthusiast and bike riding champion
is_default: true

Row 4:
name: Michael Smith
relationship: Son
generation: children
details: Born: 2019 | Kindergarten
description: Future engineer and block building expert
is_default: true
```

## Step 6: Configure Your Project

### 6.1 Update Configuration File
1. Open `supabase-config.js`
2. Replace `YOUR_SUPABASE_URL_HERE` with your Project URL
3. Replace `YOUR_SUPABASE_ANON_KEY_HERE` with your anon public key
4. Save the file

### 6.2 Test Your Connection
1. Open `database-test.html` in your browser
2. Click "Test Database Connection"
3. You should see: ✅ Connection Successful!

## Step 7: Verify Everything Works

### 7.1 Check Your Data
In the test page, you should see:
- ✅ Database connected
- ✅ Table found
- ✅ Sample data loaded
- 📊 JSON display of your family members

### 7.2 Dashboard Exploration
Explore your Supabase dashboard:
- **Table Editor:** View and edit data
- **API:** Documentation for your database
- **Logs:** See database activity
- **Settings:** Project configuration

## Troubleshooting

### Connection Fails
- ✅ Check URL format: `https://project-id.supabase.co`
- ✅ Verify you're using the "anon" key, not "service_role"
- ✅ Ensure table name is exactly `family_members`
- ✅ Check that RLS is disabled for learning

### Table Not Found
- ✅ Verify table name: `family_members` (with underscore)
- ✅ Check you're in the correct project
- ✅ Refresh the dashboard and try again

### Insert Fails
- ✅ Check required fields are filled
- ✅ Verify column names match exactly
- ✅ Ensure data types are correct

## Next Steps

🎉 **Congratulations!** You now have:
- ✅ A professional cloud database
- ✅ Properly structured family data
- ✅ Working API connection
- ✅ Foundation for advanced features

**Coming in v0.11:** Connect your family tree to read data from Supabase instead of LocalStorage!

## Security Notes

### Current Setup (Learning)
- 🔓 RLS disabled for simplicity
- 🔓 Public read/write access
- ⚠️ Only suitable for learning and family use

### Future Improvements (v0.12+)
- 🔐 Row Level Security enabled
- 👤 User authentication
- 🛡️ Proper access controls
- 🔒 Production-ready security

---

**Need Help?** Check the Supabase documentation at [supabase.com/docs](https://supabase.com/docs) or review the troubleshooting section above. 