type FAQItem = {
  question: string;
  answer: string[];
};

export type FAQSectionType = {
  title: string;
  items: FAQItem[];
};
