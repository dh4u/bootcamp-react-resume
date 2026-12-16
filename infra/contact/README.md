Deploy this shared stack once in us-east-1. Verify contact@scottharvey.dev or its domain in SES first. In the SES sandbox also verify scott.harvey@outlook.com. The visitor address is only used for Reply-To.

With AWS SAM CLI and the personal AWS profile, run from this directory:

    sam validate --lint
    sam deploy --guided --stack-name resume-contact --region us-east-1

Set NEXT_PUBLIC_CONTACT_URL to the Endpoint stack output in both Amplify branch build environments and rebuild. With no variable the form opens a local email draft. Check the SES acceptance response and actual inbox delivery separately.

The shared gateway throttle is best effort. The hidden field and origin check deter basic automation but cannot stop direct scripted requests. Monitor API and SES usage and set a billing alert before going live.
