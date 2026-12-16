Deploy this shared stack once in us-east-1. Verify contact@scottharvey.dev or its domain in SES first. In the SES sandbox also verify scott.harvey@outlook.com. The visitor address is only used for Reply-To.

With AWS SAM CLI and the personal AWS profile, run from this directory:

    sam validate --lint
    sam deploy --guided --stack-name resume-contact --region us-east-1

Both sites read the public Endpoint stack output from NEXT_PUBLIC_CONTACT_URL in .env.production at build time. Update that file and rebuild both sites if the endpoint changes. Only scottharvey.dev, www.scottharvey.dev, and portfolio.scottharvey.dev are allowed. Keep the gateway origins and Lambda subject map in sync. With no variable the form opens a local email draft. Check the SES acceptance response and actual inbox delivery separately.

The shared gateway throttle is best effort. The hidden field and origin check deter basic automation but cannot stop direct scripted requests. Monitor API and SES usage and set a billing alert before going live.
