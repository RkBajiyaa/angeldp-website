'use client'; // This tells Next.js this component runs in the browser

import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';

export default function ContactForm() {
  return (
    <Card hover={false} className="shadow-sm">
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <Input label="Full Name" placeholder="Enter your name" />
        <Input label="Coaching Center Name" placeholder="Optional" />
        <Input label="Requirement" placeholder="How can we help you?" isTextarea={true} rows={4} />
        <Button variant="primary" className="w-full">Send Inquiry</Button>
      </form>
    </Card>
  );
}