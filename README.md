# HireConnect

HireConnect is a standalone Angular frontend for candidate, recruiter, and admin workflows.

## Local development

Run `npm start` to serve the app at `http://localhost:4200/`.

## Build

Run `npm run build` to generate the static site at `dist/hire-connect/browser`.

## Testing

Run `npm test` to execute the Angular unit tests.

## S3 static hosting

### Option 1: Automated Deploy Script (Recommended)

**Prerequisites:**
- AWS CLI installed and configured with credentials
- S3 bucket created (with optional CloudFront distribution)

**Deploy:**
```bash
chmod +x scripts/deploy-s3.sh
./scripts/deploy-s3.sh my-hire-connect-bucket [optional-cloudfront-distribution-id]
```

Example with CloudFront:
```bash
./scripts/deploy-s3.sh my-hire-connect-bucket E123ABC456DEF
```

The script will:
1. Build the app (if not already built)
2. Upload all files to S3 with proper caching headers
3. Upload `index.html` with no-cache policy for SPA routing
4. Invalidate CloudFront cache (if distribution ID provided)

### Option 2: Manual Deployment

**Step 1: Build the app**
```bash
npm run build
```

**Step 2: Create S3 bucket** (if not already created)
```bash
aws s3 mb s3://my-hire-connect-bucket --region us-east-1
```

**Step 3: Upload files to S3**
```bash
aws s3 sync dist/hire-connect/browser s3://my-hire-connect-bucket --delete
```

**Step 4: Enable static website hosting**
1. Go to AWS S3 Console → your bucket
2. Properties → Static website hosting → Enable
3. Set "Index document" to `index.html`
4. Set "Error document" to `index.html` (for SPA routing)
5. Save

**Step 5: Update bucket policy** (if needed for public access)
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::my-hire-connect-bucket/*"
    }
  ]
}
```

**Step 6: Optional — Set up CloudFront CDN**
1. CloudFront Console → Create distribution
2. Origin domain: select your S3 bucket
3. Default cache behavior: Use `index.html` as error document for SPA routing
4. Create distribution and wait ~5 min for activation
5. Use the CloudFront domain (e.g., `d123abc.cloudfront.net`) as your app URL

**Step 7: (Optional) Invalidate CloudFront**
```bash
aws cloudfront create-invalidation --distribution-id E123ABC456DEF --paths "/*"
```

### Option 3: CI/CD Deployment (GitHub Actions)

The `.github/workflows/aws-deploy.yml` workflow deploys on every push to `main`:
- Set these **GitHub Secrets**:
  - `AWS_ACCESS_KEY_ID`
  - `AWS_SECRET_ACCESS_KEY`
  - `S3_BUCKET` (your bucket name)
  - `CLOUDFRONT_DISTRIBUTION_ID` (optional)
- On push to `main`, the workflow will build and deploy automatically

## Notes

The app uses Angular standalone components, lazy routes, and Tailwind CSS styling. Production build output is at `dist/hire-connect/browser`.
