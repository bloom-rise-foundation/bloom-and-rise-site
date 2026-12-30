/** An email address that, when it has to wrap, breaks after the "@" and not in the middle of a word. */
export default function Address({ email }: { email: string }) {
  const [name, domain] = email.split("@");
  return <b className="addr">{name}@<wbr />{domain}</b>;
}
