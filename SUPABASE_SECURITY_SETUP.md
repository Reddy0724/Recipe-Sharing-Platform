# Supabase Security Setup Guide

## Fix Performance Warnings

### Issue 1: Functions with Mutable search_path

**Warning:** `Function 'public.handle_new_user' has a role mutable search_path`

This is a security warning. Fix it by running the SQL below.

#### Solution:

1. Go to your Supabase dashboard → **SQL Editor**
2. Run the SQL from `supabase/FIX_SECURITY_WARNINGS.sql`
3. Or run this SQL directly:

```sql
-- Fix handle_new_user function
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, user_name, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'user_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$;

-- Fix handle_updated_at function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc'::text, NOW());
  RETURN NEW;
END;
$$;
```

**What this does:**
- Sets a fixed `search_path = public` to prevent security vulnerabilities
- Ensures functions only access the `public` schema
- Prevents potential SQL injection through search_path manipulation

### Issue 2: Enable HaveIBeenPwned Password Checking

**Recommendation:** Enable HaveIBeenPwned password checking for enhanced security.

#### Solution:

1. Go to your Supabase dashboard
2. Navigate to **Authentication** → **Settings** (or **Authentication** → **Policies**)
3. Scroll down to **Password Requirements** or **Security** section
4. Find the option: **"Check passwords against HaveIBeenPwned database"**
5. **Enable** this feature
6. Click **Save**

**What this does:**
- Checks user passwords against the HaveIBeenPwned database
- Prevents users from using compromised passwords
- Enhances security by blocking known breached passwords

**Note:** This feature is available in Supabase dashboard settings. If you don't see this option:
- It might be in **Project Settings** → **Auth** → **Password**
- Or it might be a newer feature - check Supabase documentation for your version

## Verify Fixes

After running the SQL fixes:

1. Go to **Database** → **Functions** in Supabase
2. Check that `handle_new_user` and `handle_updated_at` show no warnings
3. The performance score should improve

## Additional Security Recommendations

1. **Enable Email Confirmation** (if not already enabled)
   - Authentication → Settings → Enable email confirmations

2. **Set Strong Password Requirements**
   - Minimum length: 8+ characters
   - Require special characters (optional)

3. **Enable Rate Limiting**
   - Prevents brute force attacks
   - Usually enabled by default in Supabase

4. **Review RLS Policies**
   - Ensure policies are correctly set
   - Test that users can only access their own data


