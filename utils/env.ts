function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable: ${name}. Check your .env file.`);
  return value;
}

export const env = {
  formUsername: required('FORM_USERNAME'),
  formPassword: required('FORM_PASSWORD'),
};