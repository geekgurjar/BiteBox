import  { useState } from 'react';

const Accordion = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const items = [
    {
      question: "How bitebox is different from Other Platform ?",
      answer: `We at bitebox have a variety of meals available from your nearby food places at an affordable price to your doorstep. These meals are subscription based , varying from ten days to 6 months . Additionally these meals will be freshly made .`,
    },
    {
      question: "What types of meals do you offer?",
      answer: ` We offer a wide variety of meals, including vegetarian, vegan, gluten-free, and meat options. Each meal is carefully crafted to provide a balanced and delicious lunch.`,
    },
    {
      question: "How do I place an order?",
      answer: ` You can easily place an order through our website by browsing the menu, selecting your meal, and proceeding to checkout. Simply follow the steps to complete your order.`,
    },

    {
        question: "Can I customize my meal?",
        answer: ` Yes! Many of our meals can be customized to meet your dietary needs or preferences. You can select from a variety of options during the order process.`,
      },
      {
        question: "What are your delivery times?",
        answer: `  We deliver from 7Am-9PM, Monday through Sunday. You can select your preferred delivery time during the checkout process.`,
      },
    
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '800px', margin: '30px auto' }}>
      {items.map((item, index) => (
        <div key={index} style={{ border: '1px solid #e5f3fa', borderRadius: '10px', overflow: 'hidden' }}>
          <div
            style={{
              padding: '20px 25px',
              fontWeight: '600',
              cursor: 'pointer',
              zIndex:'-1',
              position: 'relative',
              background: activeIndex === index ? '#e5f3fa' : 'transparent',
            }}
            onClick={() => toggleAccordion(index)}
          >
            {item.question}
            <span
              style={{
                content: '""',
                background: 'url(https://www.svgrepo.com/show/357035/angle-down.svg) no-repeat center',
                width: '20px',
                height: '20px',
                transition: '0.4s',
                zIndex:'-1',
                display: 'inline-block',
                position: 'absolute',
                right: '20px',
                top: '20px',
                transform: activeIndex === index ? 'rotateX(180deg)' : 'rotateX(0)',
              }}
            />
          </div>
          <div
            style={{
              padding: '0 25px',
              maxHeight: activeIndex === index ? `${item.answer.length * 0.1}rem` : '0',
              transition: 'max-height 0.5s ease',
              overflow: 'hidden',
            }}
          >
            <p>{item.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
