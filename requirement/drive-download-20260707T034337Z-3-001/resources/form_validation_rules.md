# Form Validation Rules

## Registration
- Full name: 2 to 60 characters.
- Email: valid email format and unique within local demo data.
- Password: at least 8 characters with uppercase, lowercase, and a number.
- Confirm password: must match.
- Neighborhood: 2 to 50 characters.

## Login
- Email and password are required.
- Invalid credentials show one clear form-level message.

## Profile
- Full name and neighborhood follow registration limits.
- Bio may contain up to 220 characters.
- Email remains read-only for supplied demo accounts.

## Book form
- Title: 1 to 100 characters.
- Author: 1 to 80 characters.
- Genre: required from the supplied set.
- Condition: required from Like New, Very Good, Good, or Fair.
- Availability: required from Available, Reserved, or Exchanged.
- Description: 20 to 500 characters.
- Cover: required.

## Request form
- Optional message: up to 240 characters.
- Submit is disabled when the book cannot be requested.

Show errors beside the related fields and preserve entered values after a failed submission.
