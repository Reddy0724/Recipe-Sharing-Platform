# Authentication Testing Guide

This guide will walk you through testing the authentication flow step by step.

## Prerequisites

1. ✅ Supabase project is set up
2. ✅ Database tables are created (profiles, recipes, favorites)
3. ✅ `.env.local` file is configured with Supabase credentials
4. ✅ Dev server is running: `npm run dev`

## Testing Steps

### Step 1: Check Supabase Auth Settings

1. Go to your Supabase dashboard: https://app.supabase.com
2. Navigate to **Authentication** → **Settings**
3. Verify:
   - **Enable Email Signup** is ON
   - **Confirm email** setting (check if email confirmation is required)
   - **Site URL** is set (e.g., `http://localhost:3000`)

### Step 2: Test Sign Up Flow

1. **Visit Sign Up Page**
   - Go to: http://localhost:3000/signup
   - You should see the signup form

2. **Fill in the Form**
   - Email: Use a test email (e.g., `test@example.com`)
   - Password: At least 6 characters
   - Confirm Password: Same as password
   - Full Name (optional): e.g., "Test User"
   - Username (optional): e.g., "testuser"

3. **Submit the Form**
   - Click "Create account"
   - You should see a success message
   - Check your email for verification (if email confirmation is enabled)

4. **Check Supabase Dashboard**
   - Go to **Authentication** → **Users**
   - You should see your new user
   - Go to **Table Editor** → **profiles**
   - You should see a profile record created automatically

### Step 3: Test Login Flow

1. **Visit Login Page**
   - Go to: http://localhost:3000/login
   - Or click "Login" from the home page

2. **Enter Credentials**
   - Email: The email you used to sign up
   - Password: Your password

3. **Submit**
   - Click "Sign in"
   - You should be redirected to the home page
   - The header should now show "Profile" and "Sign Out" instead of "Login" and "Sign Up"

### Step 4: Test Profile Page

1. **Visit Profile Page**
   - Click "Profile" in the header (when logged in)
   - Or go to: http://localhost:3000/profile

2. **View Profile**
   - You should see your email (read-only)
   - You should see your username and full name fields

3. **Update Profile**
   - Change your username or full name
   - Click "Save Changes"
   - You should see a success message
   - Check the database to verify the update

### Step 5: Test Sign Out

1. **Sign Out**
   - Click "Sign Out" in the header
   - You should be redirected to the home page
   - The header should now show "Login" and "Sign Up" again

2. **Try Accessing Protected Page**
   - Try to visit: http://localhost:3000/profile
   - You should be redirected to `/login`

### Step 6: Test Auth State Persistence

1. **Login Again**
   - Sign in with your credentials
   - Refresh the page
   - You should remain logged in (auth state persists)

2. **Check Browser**
   - Open DevTools → Application → Cookies
   - You should see Supabase auth cookies

## Common Issues & Solutions

### Issue: "User already registered"
- **Solution**: Use a different email or delete the user from Supabase dashboard

### Issue: "Invalid login credentials"
- **Solution**: 
  - Check if email confirmation is required (verify email first)
  - Check password is correct
  - Check user exists in Supabase dashboard

### Issue: Profile not created automatically
- **Solution**: 
  - Check the trigger `on_auth_user_created` exists in Supabase
  - Check the function `handle_new_user()` exists
  - Run the migration SQL again if needed

### Issue: Redirect not working after login
- **Solution**: 
  - Check browser console for errors
  - Verify `router.refresh()` is being called
  - Check if there are any middleware issues

### Issue: Auth state not updating
- **Solution**:
  - Check browser console for errors
  - Verify AuthProvider is wrapping the app in `layout.tsx`
  - Check Supabase connection is working

## Testing Checklist

- [ ] Can create a new account
- [ ] Profile is created automatically in database
- [ ] Can login with credentials
- [ ] Header updates based on auth state
- [ ] Can access profile page when logged in
- [ ] Can update profile information
- [ ] Can sign out
- [ ] Protected pages redirect to login when not authenticated
- [ ] Auth state persists on page refresh
- [ ] Auth state updates in real-time across tabs

## Next Steps After Testing

Once authentication is working:
1. ✅ Test creating recipes (requires auth)
2. ✅ Test favorites functionality
3. ✅ Test search and filtering
4. ✅ Test recipe CRUD operations

## Debugging Tips

1. **Check Browser Console**
   - Look for any JavaScript errors
   - Check network requests to Supabase

2. **Check Supabase Logs**
   - Go to **Logs** → **Auth Logs** in Supabase dashboard
   - See what auth events are happening

3. **Check Database**
   - Verify users are being created in `auth.users`
   - Verify profiles are being created in `profiles` table

4. **Check Environment Variables**
   - Verify `.env.local` has correct values
   - Restart dev server after changing env vars

