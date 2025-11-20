# Add Bio Field to Profiles

## Step 1: Run the Migration SQL

1. Go to your Supabase dashboard: https://app.supabase.com
2. Navigate to **SQL Editor**
3. Click **New Query**
4. Copy and paste the contents of `supabase/migrations/002_add_bio_to_profiles.sql`
5. Click **Run**

This will:
- Add a `bio` TEXT column to the `profiles` table
- Update the trigger function to handle bio field

## Step 2: Verify the Column Was Added

1. Go to **Table Editor** in Supabase
2. Click on the `profiles` table
3. You should see a new `bio` column (TEXT type)

## Step 3: Test the Profile Page

1. Visit: http://localhost:3000/profile
2. You should now see a "Bio" textarea field
3. Enter your bio and click "Save Changes"
4. The bio should be saved to your profile

## What's Been Updated

✅ Database migration SQL created
✅ TypeScript types updated to include bio
✅ Profile page updated with bio field
✅ Header links already point to Profile page
✅ Save functionality includes bio

## Profile Page Features

- **Email**: Read-only (from auth)
- **Username**: Editable
- **Full Name**: Editable
- **Bio**: Editable textarea (500 character limit)
- **Save Changes**: Updates all fields in Supabase

The profile page is now fully functional with bio support!

