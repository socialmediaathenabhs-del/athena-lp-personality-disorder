
import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import vector from '../assets/Depression/vector_treatments.png';


const faqs = [
  {
    question: "1. What are the common symptoms of personality disorders?",
    answer:
      "Symptoms may include unstable moods, distorted thinking, impulsive behavior, difficulty maintaining relationships, and problems with self-identity.",
  },
  {
    question: "2. What are the different types of personality disorders?",
    answer:
      "There are 10 types, grouped into 3 clusters: A (odd/eccentric), B (dramatic/emotional), and C (anxious/fearful), including borderline, narcissistic, and paranoid personality disorders.",
  },
  {
    question: "3. What are the 5 causes of personality disorders?",
    answer:
      "Common causes include genetics, childhood trauma, abuse or neglect, brain structure differences, and environmental stressors.",
  },
  {
    question: "4. What are the new treatments for borderline personality disorder (BPD)?",
    answer:
      "Newer treatments include dialectical behavior therapy (DBT), schema therapy, mentalization-based therapy, and some medications for mood stabilization.",
  },
  {
    question: "5. What are effective therapies for borderline personality disorder?",
    answer:
      "Effective therapies include DBT, cognitive behavioral therapy (CBT), and schema therapy, often combined with medication and support groups.",
  },
  {
    question: "6. What is the most effective treatment for borderline personality disorder?",
    answer:
      "Dialectical behavior therapy (DBT) is widely considered the most effective treatment for managing BPD symptoms long-term.",
  },
  {
    question: "7. How can I find personality disorder treatment centers near me?",
    answer:
      "Search online directories, check with local hospitals, or consult a mental health professional for recommendations nearby.",
  },
  {
    question: "8. What triggers a person with borderline personality disorder?",
    answer:
      "Triggers may include fear of abandonment, criticism, rejection, relationship stress, or emotional neglect.",
  },
  {
    question: "9. How can I help someone with a personality disorder?",
    answer:
      "Support them with empathy, encourage professional help, set healthy boundaries, and educate yourself about their condition.",
  },
  {
    question: "10. How do I deal with a borderline personality disorder girlfriend?",
    answer:
      "Be patient, communicate clearly, support therapy, and maintain your own mental health. Boundaries and understanding are key.",
  },
];


const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="bg-white pb-8 sm:pb-20 px-6 max-w-7xl mx-auto relative">
      <h1 className="text-center text-[32px] font-extrabold text-[#183B82] mb-10">
        Curious? Start Here.
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 max-w-5xl mx-auto sm:mb-20">
        {faqs.map((faq, index) => {
          const isActive = index === activeIndex;

          return (
            <div
              key={index}
              className="border border-gray-300 rounded-xl bg-white overflow-hidden transition-all duration-300"
              style={{
                height: isActive ? "180px" : "72px",
              }}
            >
              <button
                onClick={() => toggleFAQ(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleFAQ(index);
                  }
                }}
                aria-expanded={isActive}
                aria-controls={`faq${index}`}
                id={`faq${index}-btn`}
                className={`w-full text-left flex justify-between items-center py-4 px-6 text-base font-normal cursor-pointer h-[72px] transition-colors duration-300 ${
                  isActive ? "bg-[#183b82] text-white" : "text-black"
                }`}
              >
                <span className="w-full pr-4">{faq.question}</span>
                <span
                  className={`w-11 h-10 rounded-full bg-white ${
                    isActive ? "text-[#183b82]" : "bg-[#183b82] text-[#183b82]"
                  } flex items-center justify-center transition-transform duration-300 ${
                    isActive ? "rotate-180" : ""
                  }`}
                >
                  <FaChevronDown />
                </span>
              </button>

              <div
                id={`faq${index}`}
                role="region"
                aria-labelledby={`faq${index}-btn`}
                className={`transition-opacity duration-300 px-6 text-[15px] text-gray-700 border-t border-gray-300 ${
                  isActive ? "opacity-100 pt-4" : "opacity-0"
                }`}
              >
                {faq.answer}
              </div>
            </div>
          );
        })}

<img
        src={vector}
        alt="Gradient divider"
        className=" hidden sm:block w-full h-auto absolute top-120 left-10"
      />
        
      </div>
    </div>
  );
};

export default FAQSection;
