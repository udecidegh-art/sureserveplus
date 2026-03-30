# Sure Serve Plus - Admin Guide

## Admin Account Setup

### Creating Your Admin Account

1. Navigate to `/admin-setup` in your browser
2. Enter your email address and create a secure password
3. Click "Create Admin Account"
4. You'll be redirected to the login page

### First Time Login

After creating your admin account:
1. Go to the login page at `/login`
2. Enter your admin credentials
3. You'll be redirected to the Admin Dashboard

## Application Workflow

The Sure Serve Plus platform uses a multi-stage approval process for applicants:

### Workflow Stages

1. **Submitted** - Initial state when applicant completes their profile
2. **Review** - Admin moves application to review stage for evaluation
3. **Interview** - Application passed review, applicant scheduled for interview
4. **Active** - Applicant passed interview and is published on the platform for hiring
5. **Rejected** - Application rejected at any stage (with reason provided)

### Managing Applicants

#### Moving Through Stages

**From Submitted:**
- Click "Move to Review" to begin evaluating the application
- Click "Reject" to reject the application with a reason

**From Review:**
- Click "Schedule Interview" to move to interview stage
- Click "Add Notes" to add internal notes about the applicant
- Click "Reject" to reject with a reason

**From Interview:**
- Click "Activate & Publish" to make the applicant available for hiring
- Click "Reject" to reject with a reason

**Active Status:**
- Applicant is now visible to employers
- Employers can browse and select active applicants for service requests

#### Admin Features

- **Download CVs**: Click the "Download CV" button to view applicant resumes
- **Admin Notes**: Add internal notes during the review process
- **Rejection Reasons**: When rejecting, you must provide a reason for transparency
- **Status Tracking**: Each applicant card shows their current status with color-coded badges

### Employer Management

View all registered employers including:
- Company name
- Contact person
- Email and phone
- Registration date

### Service Requests

Monitor and manage all service requests from employers:
- View request details (service type, duration, team type)
- Update request status (pending, in progress, completed, cancelled)
- See which applicants were selected for each request

## Key Features

### Only Active Applicants Visible to Employers

Employers can only see applicants with "Active" status. This ensures:
- Quality control through the review and interview process
- Only qualified applicants are available for hire
- Professional standards maintained across the platform

### Transparent Rejection Process

When rejecting an application:
- Admin must provide a clear rejection reason
- Reason is stored in the database
- Maintains transparency and accountability

### Complete Audit Trail

The system tracks:
- Application submission date
- Status changes
- Admin notes
- Interview scheduling
- Activation date
- Rejection reasons

## Best Practices

1. **Review Thoroughly**: Check qualifications, experience, and CVs carefully
2. **Add Notes**: Document your evaluation process for future reference
3. **Clear Rejection Reasons**: Provide constructive feedback when rejecting
4. **Timely Processing**: Move applications through stages promptly
5. **Quality Over Quantity**: Only activate applicants who meet your standards

## Technical Notes

- Database automatically tracks all timestamps
- RLS (Row Level Security) ensures data access is properly restricted
- All status changes are immediately reflected across the platform
- Employers automatically see only active applicants through database policies
