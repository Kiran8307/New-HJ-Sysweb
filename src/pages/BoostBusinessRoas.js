import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Input, Select } from "antd";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaCode,
  FaLayerGroup,
  FaCartShopping,
  FaArrowTrendUp,
  FaMagnifyingGlass,
  FaBullseye,
  FaCircleCheck,
} from "react-icons/fa6";
import Seo from "../components/Seo";
import BreadcrumbHero from "../components/BreadcrumbHero";
import HangingBoard from "../components/BreadCrumb/HangingBoard";
import pageData from "../data/boostBusinessRoas.json";
import "./../style/boost-business-roas.css";

const { TextArea } = Input;
const API_URL = "https://hjforms.socialsadhu.com/api/form-submissions";

const ICON_MAP = {
  code: <FaCode />,
  layers: <FaLayerGroup />,
  shopping: <FaCartShopping />,
  trending: <FaArrowTrendUp />,
  search: <FaMagnifyingGlass />,
  bullseye: <FaBullseye />,
};

export default function BoostBusinessRoas() {
  const {
    seo,
    breadcrumb,
    hangingBoard,
    heroSection,
    servicesSection,
    planSection,
    processSection,
    contactSection,
    testimonialsSection,
    faqSection,
  } = pageData;

  const prefersReduced = useReducedMotion();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [expandedReview, setExpandedReview] = useState(null);
  const navigate = useNavigate();

  const fadeUp = {
    hidden: { opacity: 0, y: prefersReduced ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.2, 0.9, 0.2, 1] },
    },
  };

  const onFinish = async (values) => {
    setMsg("");
    setLoading(true);

    const fd = new FormData();
    fd.append("form_type", "contact_us");
    if (values.name) fd.append("full_name", values.name.trim());
    if (values.email) fd.append("email", values.email.trim());
    if (values.phone) fd.append("contact", values.phone.trim());
    if (values.service) fd.append("services", values.service);
    if (values.message) fd.append("description", values.message.trim());
    if (values.website) fd.append("ext1", values.website.trim());
    if (values.budget) fd.append("ext2", values.budget);
    if (values.timeline) fd.append("ext3", values.timeline);

    try {
      const res = await fetch(API_URL, { method: "POST", body: fd });
      let data = {};
      try {
        data = await res.json();
      } catch {}

      if (res.ok) {
        setMsg(data?.message || "Thanks! We'll be in touch shortly.");
        form.resetFields();
        navigate("/thank-you");
      } else {
        setMsg(data?.message || `Something went wrong (${res.status}). Please try again.`);
      }
    } catch (err) {
      setMsg(err?.message || "Network/Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Seo
        title={seo.title}
        description={seo.description}
        canonical={seo.canonical}
        ogImage={seo.ogImage}
      />

      <BreadcrumbHero
        title={breadcrumb.title}
        crumbs={breadcrumb.crumbs}
        bgImage={breadcrumb.bgImage}
      />

      <HangingBoard
        text={hangingBoard.text}
        typingSpeed={hangingBoard.typingSpeed}
      />

      <section className="bgs-hero mt">
        <img
          src="/boost-business-roas/star-spark.png"
          alt=""
          className="bgs-bulb-decor"
          aria-hidden="true"
        />

        <div className="bgs-container">
          <div className="bgs-hero-grid">
            <motion.div
              className="bgs-hero-left"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="bgs-subtitle">
                <span className="bgs-subtitle-dot" aria-hidden="true" />
                <span>{heroSection.subtitle}</span>
              </div>

              <h2 className="h2">{heroSection.title}</h2>

              <p className="p">{heroSection.description}</p>

              <div className="bgs-btn-row">
                <Link to={heroSection.primaryBtn.href} className="btn bgs-btn-solid hero-cta">
                  {heroSection.primaryBtn.label}
                </Link>
                <Link to={heroSection.secondaryBtn.href} className="btn btn-primary hero-cta">
                  {heroSection.secondaryBtn.label}
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="bgs-hero-right"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <img
                src={heroSection.image.src}
                alt={heroSection.image.alt}
                className="bgs-hero-img"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bgs-services mt">
        <img
          src="/sprak-service.gif"
          alt=""
          className="bgs-spark-decor"
          aria-hidden="true"
        />

        <div className="bgs-container">
          <motion.div
            className="bgs-section-head"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="bgs-subtitle">
              <span>{servicesSection.subtitle}</span>
            </div>
            <h2 className="h2">{servicesSection.title}</h2>
            <p className="p">{servicesSection.description}</p>
          </motion.div>

          <div className="bgs-cards-grid">
            {servicesSection.cards.map((card, idx) => (
              <motion.div
                className="bgs-service-card"
                key={idx}
                initial={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: prefersReduced ? 0 : idx * 0.06 }}
                viewport={{ once: true, amount: 0.15 }}
              >
                <div className="bgs-card-icon">{ICON_MAP[card.icon] || <FaCode />}</div>
                <h3 className="bgs-card-title">{card.title}</h3>
                <p className="bgs-card-desc">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bgs-plan mt">
        <img
          src="/boost-business-roas/star-spark.png"
          alt=""
          className="bgs-bulb-decor"
          aria-hidden="true"
        />

        <div className="bgs-container">
          <div className="bgs-plan-grid">
            <motion.div
              className="bgs-plan-left"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <img
                src={planSection.image.src}
                alt={planSection.image.alt}
                className="bgs-plan-img"
              />
            </motion.div>

            <motion.div
              className="bgs-plan-right"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="bgs-subtitle">
                <span>{planSection.subtitle}</span>
              </div>

              <h2 className="h2">{planSection.title}</h2>

              <p className="p">{planSection.description}</p>

              <ul className="bgs-plan-bullets">
                {planSection.bullets.map((item, idx) => (
                  <li key={idx}>
                    <FaCircleCheck aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link to={planSection.button.href} className="btn btn-primary hero-cta">
                {planSection.button.label}
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bgs-process mt">
        <div className="bgs-vector-decor" aria-hidden="true">
          <img src="/service/small-vector.png" alt="" className="bgs-vector-small" />
          <img src="/service/big-vector.png" alt="" className="bgs-vector-big" />
        </div>

        <div className="bgs-container">
          <motion.div
            className="bgs-section-head"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="bgs-subtitle">
              <span>{processSection.subtitle}</span>
            </div>
            <h2 className="h2">{processSection.title}</h2>
            <p className="p">{processSection.description}</p>
          </motion.div>

          <div className="bgs-process-grid">
            {processSection.steps.map((step, idx) => (
              <motion.div
                className="bgs-service-card"
                key={idx}
                initial={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: prefersReduced ? 0 : idx * 0.08 }}
                viewport={{ once: true, amount: 0.15 }}
              >
                <div className="bgs-step-num">{step.number}</div>
                <h3 className="bgs-card-title">{step.title}</h3>
                <p className="bgs-card-desc">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bgs-contact mt">
        <div className="bgs-container">
          <div className="bgs-contact-grid">
            <motion.div
              className="bgs-contact-left"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="bgs-subtitle">
                <span>{contactSection.subtitle}</span>
              </div>
              <h2 className="h2">{contactSection.title}</h2>
              <p className="p">{contactSection.description}</p>

              <div className="bgs-contact-meta">
                <div>
                  <strong>{contactSection.phoneLabel} </strong>
                  <a href={`tel:${contactSection.phone.replace(/\s+/g, "")}`}>
                    {contactSection.phone}
                  </a>
                </div>
                <div>
                  <strong>{contactSection.emailLabel} </strong>
                  <a href={`mailto:${contactSection.email}`}>{contactSection.email}</a>
                </div>
              </div>

              <p className="bgs-contact-disclaimer">{contactSection.disclaimer}</p>
            </motion.div>

            <motion.div
              className="bgs-form-card"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <h3 className="bgs-form-title">{contactSection.formTitle}</h3>
              <p className="bgs-form-subtitle">{contactSection.formSubtitle}</p>

              <Form
                form={form}
                layout="vertical"
                requiredMark={false}
                onFinish={onFinish}
                className="bgs-form"
              >
                <div className="bgs-form-row-2">
                  <Form.Item
                    name="name"
                    label="Your name *"
                    rules={[{ required: true, message: "Please enter your name" }]}
                  >
                    <Input placeholder="Full name" />
                  </Form.Item>

                  <Form.Item
                    name="email"
                    label="Business email *"
                    rules={[
                      { required: true, message: "Please enter your business email" },
                      { type: "email", message: "Enter a valid email" },
                    ]}
                  >
                    <Input placeholder="name@company.com" type="email" />
                  </Form.Item>
                </div>

                <div className="bgs-form-row-2">
                  <Form.Item
                    name="phone"
                    label="Phone number *"
                    rules={[{ required: true, message: "Please enter your phone number" }]}
                  >
                    <Input placeholder="Phone number" />
                  </Form.Item>

                  <Form.Item name="website" label="Website (optional)">
                    <Input placeholder="https://example.com" />
                  </Form.Item>
                </div>

                <Form.Item
                  name="service"
                  label="Service needed *"
                  rules={[{ required: true, message: "Please select a service" }]}
                >
                  <Select
                    placeholder="Select a service"
                    popupClassName="bgs-select-dropdown"
                    options={contactSection.services.map((s) => ({ value: s, label: s }))}
                  />
                </Form.Item>

                <div className="bgs-form-row-2">
                  <Form.Item name="budget" label="Project budget (optional)">
                    <Select
                      placeholder="Select approximate project budget"
                      popupClassName="bgs-select-dropdown"
                      options={contactSection.budgets.map((b) => ({ value: b, label: b }))}
                    />
                  </Form.Item>

                  <Form.Item name="timeline" label="When do you want to start?">
                    <Select
                      placeholder="Choose timeline"
                      popupClassName="bgs-select-dropdown"
                      options={contactSection.timelines.map((t) => ({ value: t, label: t }))}
                    />
                  </Form.Item>
                </div>

                <Form.Item
                  name="message"
                  label="What would you like to achieve? *"
                  rules={[{ required: true, message: "Please share your goal" }]}
                >
                  <TextArea
                    rows={3}
                    placeholder="Tell us about the website, growth or marketing challenge you want to solve."
                  />
                </Form.Item>

                <p className="bgs-form-consent">{contactSection.consentNote}</p>

                <button
                  type="submit"
                  className="btn bgs-btn-solid hero-cta bgs-form-submit"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : contactSection.submitLabel}
                </button>

                {msg ? <p className="bgs-form-msg">{msg}</p> : null}
              </Form>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bgs-testimonials mt">
        <div className="bgs-container">
          <motion.div
            className="bgs-section-head"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="bgs-subtitle">
              <span>{testimonialsSection.subtitle}</span>
            </div>
            <h2 className="h2">{testimonialsSection.title}</h2>
            <p className="p">{testimonialsSection.description}</p>
          </motion.div>

          <div className="bgs-marquee-viewport">
            <div className="bgs-marquee-track">
              {[...testimonialsSection.items, ...testimonialsSection.items].map((item, idx) => {
                const isExpanded = expandedReview === idx;
                const isLong = item.quote.length > 150;
                return (
                  <div className="bgs-t-card" key={idx}>
                    <div>
                      <div className="bgs-t-top">
                        <div className="bgs-t-stars" aria-label={`${item.stars} out of 5 stars`}>
                          {"★".repeat(item.stars)}
                        </div>
                        {item.badge ? <span className="bgs-t-badge">{item.badge}</span> : null}
                      </div>
                      <p className={`bgs-t-quote ${isExpanded ? "is-expanded" : ""}`}>
                        “{item.quote}”
                      </p>
                      {isLong ? (
                        <button
                          type="button"
                          className="bgs-t-readmore"
                          onClick={() => setExpandedReview(isExpanded ? null : idx)}
                        >
                          {isExpanded ? "Read less" : "Read more"}
                        </button>
                      ) : null}
                    </div>

                    <div className="bgs-t-author">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="bgs-t-avatar"
                      />
                      <div>
                        <div className="bgs-t-name">{item.name}</div>
                        <div className="bgs-t-role">{item.role}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bgs-faq-section mt">
        <div className="bgs-container">
          <motion.div
            className="bgs-section-head"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="bgs-subtitle">
              <span>{faqSection.subtitle}</span>
            </div>
            <h2 className="h2">{faqSection.title}</h2>
          </motion.div>

          <div className="bgs-faq-list">
            {faqSection.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`bgs-faq-item ${isOpen ? "is-open" : ""}`} key={idx}>
                  <button
                    type="button"
                    className="bgs-faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <span className="bgs-faq-toggle" aria-hidden="true">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen ? <p className="bgs-faq-answer">{item.answer}</p> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
