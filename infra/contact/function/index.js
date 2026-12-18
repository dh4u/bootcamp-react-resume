const {SESv2Client, SendEmailCommand} = require('@aws-sdk/client-sesv2');
const ses = new SESv2Client({maxAttempts: 1});
const subjects = new Map([
  ['https://portfolio.scottharvey.dev', 'Portfolio inquiry | scottharvey.dev'],
  ['https://scottharvey.dev', 'Resume inquiry | scottharvey.dev'],
  ['https://www.scottharvey.dev', 'Resume inquiry | scottharvey.dev'],
]);

exports.handler = async ({headers, body, isBase64Encoded}) => {
  const subject = subjects.get(headers.origin);
  if (!subject) return {statusCode: 403};
  if (isBase64Encoded || !body || body.length > 8192 || !/^application\/json(;|$)/i.test(headers['content-type'])) {
    return {statusCode: 400};
  }
  let data;
  try {
    data = JSON.parse(body);
  } catch {
    return {statusCode: 400};
  }
  const {name, email, message, website} = data || {};
  if (
    website ||
    ![name, email, message].every(v => typeof v === 'string' && v.trim()) ||
    name.length > 100 ||
    /[\r\n]/.test(name) ||
    message.length > 2000 ||
    email.length > 254 ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)
  )
    return {statusCode: 400};

  try {
    await ses.send(
      new SendEmailCommand({
        FromEmailAddress: process.env.SENDER,
        Destination: {ToAddresses: [process.env.RECIPIENT]},
        ReplyToAddresses: [email],
        Content: {
          Simple: {
            Subject: {Data: subject},
            Body: {Text: {Data: name + ' <' + email + '>\n\n' + message, Charset: 'UTF-8'}},
          },
        },
      }),
    );
    return {statusCode: 204};
  } catch (error) {
    console.error('SES delivery failed', error.name, error.$metadata?.requestId);
    return {statusCode: 502};
  }
};
