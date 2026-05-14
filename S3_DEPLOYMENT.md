# S3 Deployment Checklist

This checklist will help you deploy the HireConnect Angular frontend to AWS S3.

## Quick Start (Automated)

If you have AWS CLI configured, run:
```bash
chmod +x scripts/deploy-s3.sh
./scripts/deploy-s3.sh my-hire-connect-bucket
```

To deploy with CloudFront:
```bash
./scripts/deploy-s3.sh my-hire-connect-bucket E123ABC456DEF
```

---

## Pre-Deployment Checklist

- [ ] AWS account created and logged in
- [ ] AWS CLI installed and configured with credentials
  ```bash
  aws configure
  # Enter Access Key ID, Secret Access Key, default region (e.g., us-east-1)
  ```
- [ ] Production build tested locally with `npm start`
- [ ] All unit tests pass: `npm test -- --watch=false --browsers=ChromeHeadless`

---

## Deployment Steps

### Option A: Automated (Recommended)

1. [ ] Build the app (or let the script do it):
   ```bash
   npm run build
   ```

2. [ ] Run the deploy script:
   ```bash
   chmod +x scripts/deploy-s3.sh
   ./scripts/deploy-s3.sh my-hire-connect-bucket [cloudfront-id]
   ```

3. [ ] Verify deployment:
   - S3 Console: Check `my-hire-connect-bucket` contains all files
   - CloudFront (optional): Visit your distribution domain

### Option B: Manual (if you prefer)

1. [ ] Build the app:
   ```bash
   npm run build
   ```

2. [ ] Create S3 bucket (if needed):
   ```bash
   aws s3 mb s3://my-hire-connect-bucket --region us-east-1
   ```

3. [ ] Upload files:
   ```bash
   aws s3 sync dist/hire-connect/browser s3://my-hire-connect-bucket --delete
   ```

4. [ ] Enable S3 static website hosting:
   - AWS S3 Console → your bucket
   - Properties → Static website hosting → Enable
   - Index document: `index.html`
   - Error document: `index.html` (important for SPA routing!)

5. [ ] Update bucket policy for public access (if needed):
   - AWS S3 Console → Permissions → Bucket policy
   - Add the policy from [README.md](README.md#step-5-update-bucket-policy)

6. [ ] (Optional) Set up CloudFront:
   - CloudFront Console → Create distribution
   - Origin: your S3 bucket
   - Cache behavior: error document = `index.html`

7. [ ] (Optional) Invalidate CloudFront cache:
   ```bash
   aws cloudfront create-invalidation --distribution-id E123ABC456DEF --paths "/*"
   ```

---

## Post-Deployment Verification

- [ ] **S3 endpoint**: Visit `https://my-hire-connect-bucket.s3.amazonaws.com/` (if static hosting enabled)
- [ ] **CloudFront domain**: Visit `https://d123abc.cloudfront.net` (if using CloudFront)
- [ ] **Routes work**: Navigate between login, register, candidate/recruiter/admin dashboards
- [ ] **Assets load**: Check browser dev tools for 404 errors
- [ ] **Responsive**: Test on mobile and desktop

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **403 Forbidden on S3 endpoint** | Ensure bucket policy allows public `s3:GetObject` |
| **CloudFront shows "Access Denied"** | Set CloudFront error document to `index.html` for SPA routing |
| **Routes return 404** | Ensure S3 static website hosting is enabled with `index.html` as error document |
| **Stale content after deploy** | Run CloudFront invalidation: `aws cloudfront create-invalidation --distribution-id E123ABC456DEF --paths "/*"` |

---

## CI/CD (GitHub Actions)

To enable automated deployment on every push to `main`:

1. [ ] Set GitHub Secrets in your repo:
   - `AWS_ACCESS_KEY_ID`
   - `AWS_SECRET_ACCESS_KEY`
   - `S3_BUCKET` (your bucket name)
   - `CLOUDFRONT_DISTRIBUTION_ID` (optional)

2. [ ] Push to `main` branch — the workflow in `.github/workflows/aws-deploy.yml` will deploy automatically

---

## Files Ready to Deploy

Build output location: `dist/hire-connect/browser/`

Key files:
- `index.html` — App entry point (no-cache)
- `main-*.js` — Main app bundle
- `polyfills-*.js` — Browser polyfills
- `styles-*.css` — Global styles (Tailwind CSS)
- `chunk-*.js` — Lazy-loaded feature modules
- `favicon.ico` — App icon

Total size: ~327 KB (gzipped: ~75 KB)

---

## Questions or Issues?

Refer to the full README at [README.md](README.md#s3-static-hosting) for detailed docs.
