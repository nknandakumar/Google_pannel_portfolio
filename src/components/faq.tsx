import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"
  
  const faqData = [
    {
      question: "Why is Nanda so famous?",
      answer: "Nanda is becoming recognized in the tech community for his innovative full-stack projects and contributions to open-source. His work on LabSet and other client projects demonstrates a strong ability to deliver efficient and user-friendly web applications."
    },
    {
      question: "What is considered Nanda's best project?",
      answer: "While all his projects have their merits, 'LabSet - Programming Lab Assistant' is often highlighted for its creative use of AI to assist students, showcasing his ability to integrate modern technology into practical solutions."
    },
    {
      question: "What are the allegations against Nanda?",
      answer: "There are no known allegations against Nanda. He is a respected developer in his community."
    },
    {
      question: "What was Nanda's last project?",
      answer: "Nanda's most recently listed project is the 'Wheels Web, Lead & Disbursement Management System', a comprehensive application for managing financial leads and disbursements."
    }
  ]
  
  export function FAQ() {
    return (
      <section id="faq" className="my-12">
        <h2 className="text-xl font-bold mb-4">People also ask</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqData.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    )
  }
  