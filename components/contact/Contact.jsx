"use client";

import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiLinkedin } from "react-icons/fi";
import { contactData } from "../../data/contactData";
import styles from "./Contact.module.scss";

const ICONS = {
    email: FiMail,
    location: FiMapPin,
    linkedin: FiLinkedin,
};

export default function Contact() {
    return (
        <div className={styles.grid}>
            {contactData.map((item, index) => {
                const Icon = ICONS[item.icon];
                const content = (
                    <>
                        <div className={styles.iconWrapper} style={{ color: item.color }} aria-hidden="true">
                            {Icon && <Icon />}
                        </div>
                        <div className={styles.content}>
                            <span className={styles.label}>{item.text.label}</span>
                            <h4 className={styles.value}>{item.text.value}</h4>
                        </div>
                    </>
                );

                return item.href ? (
                    <motion.a
                        key={item.id}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className={styles.card}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        style={{ borderColor: item.color }}
                    >
                        {content}
                    </motion.a>
                ) : (
                    <motion.div
                        key={item.id}
                        className={styles.card}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        style={{ borderColor: item.color }}
                    >
                        {content}
                    </motion.div>
                );
            })}
        </div>
    );
}
