import { useState } from "react";
import { FaAngleRight } from "react-icons/fa";
import "./HowWeWork.css";

const questions = [
  {
    question: "What is financial model for development process?",
    answer:
      "Mainly it refers to a proposal made by us including the cost and time for the project containing the detailed list of requirements, tailored solutions, focused and desirable cost estimate.",
  },
  {
    question: "What areas we specialize in?",
    answer:
      "Our main focus and experience is in the field of mobile and web application development and design, we aspire to develop a well build successful application for enhancing your business, and we also do brand promotion and marketing.",
  },
  {
    question: "What areas we specialize in?",
    answer:
      "Our main focus and experience is in the field of mobile and web application development and design, we aspire to develop a well build successful application for enhancing your business, and we also do brand promotion and marketing.",
  },
  {
    question: "How will you make it all happen?",
    answer:
      "Each and every project, whether small or huge is equally important for us. Our skilled and experienced team focuses on every project and invests equal amount of time and effort to it.",
  },
  {
    question: "Our promise to solve your problems and deliver with zero bugs",
    answer:
      "Below you will find a Lots of frequently asked questions, we at JKM try to contact you and answer each and every within 24 hours. Having an experience in the field of mobile app development and web development for 5+ years , we at JKM  believe in grabbing every opportunity that comes in our way and try our best by giving our 100% to it. Your aspire to grow your business we construct a path for you",
  },
  {
    question: "What is your project development methodology?",
    answer:
      "Between Apple’s App Store, Google Play, Windows and the web, there are millions of apps. In a flooded market, what’s going to make your app stand out? You need to have a clear idea of your differentiators, how the user experience will feel, and geographically what your target market will be. These will act as your compass when development offers various product directions.",
  },
];

const HowWeWork = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="ques-ans-container">
      <h1>
        <span class="blue-text">
          Important Questions You Need to Answer Before
        </span>
        <br />
        <span class="purple-text"> Building a Mobile App.</span>{" "}
      </h1>

      <div className="ques-ans-card-container">
        {questions.map((q, idx) => (
          <div
            className={`ques-ans-card ${openIndex === idx ? "open" : ""}`}
            key={idx}
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
          >
            {openIndex === idx ? (
              <div className="answer">{q.answer}</div>
            ) : (
              <h5>
                {q.question}
                <span className="icon-wrapper">
                  <FaAngleRight />
                </span>
              </h5>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowWeWork;
