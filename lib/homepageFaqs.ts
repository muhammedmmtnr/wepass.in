export const homepageFaqs = [
  {
    question: 'Do guests need to download an app?',
    answer: 'No. Guests scan the queue QR code and use a mobile-friendly page in their browser to join and track their place.',
  },
  {
    question: 'How do guests know when it is their turn?',
    answer: 'Their live tracking page updates when staff call them. Guests can confirm they are on the way with the “I’m Coming” action.',
  },
  {
    question: 'Can staff call a party out of order?',
    answer: 'If an earlier eligible party in the same size group is waiting, staff must record a reason before calling a later party. The exception is saved in the audit history.',
  },
  {
    question: 'What if a guest changes their mind?',
    answer: 'Guests can cancel from their live ticket page. Staff can also update a ticket from the queue desk, and the change is recorded.',
  },
  {
    question: 'Does WePass send WhatsApp messages automatically?',
    answer: 'No. The WhatsApp action opens a chat with a prepared message for staff to send. Opening a chat does not mean the message was delivered.',
  },
  {
    question: 'How accurate is the estimated wait?',
    answer: 'It is an estimate based on people ahead in the group and the queue’s configured wait-time setting. Current operations may change the wait.',
  },
] as const;
