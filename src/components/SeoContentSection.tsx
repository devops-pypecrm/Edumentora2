'use client';

import React from 'react';
import { m as motion } from 'framer-motion';

export default function SeoContentSection() {
  return (
    <section className="w-full bg-white py-5 my-[15px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 md:px-8 space-y-6 text-[#002147]/85 text-sm md:text-base leading-relaxed text-justify"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-[#002147] text-center">
          Continue Your Degree Without Starting Over
        </h2>

        <p>
          For students who wish to continue their education without losing valuable time, connecting with a recognized credit transfer university in Kerala or an approved partner institution is very important. Many students look for better options when they move to a new city, need advanced facilities, or wish to study in a place that offers stronger career opportunities. In such cases, an authorized guidance center helps them carry forward the credits they have already earned.
        </p>

        <p>
          The process is simpler than you think. Students are requested to submit their mark sheets, syllabus, and proof of the subjects they have completed. Our team then checks which subjects match the partner university&apos;s syllabus. Once the credits get accepted, the student can directly join the right semester. This way, earlier coursework is valued, and the degree can be completed on time.
        </p>

        <p>
          Choosing the best credit transfer institute in Kerala saves both time and money. It also provides flexibility for students who want to transition into better colleges while keeping the progress they have already made. For anyone planning an academic shift, Edumentora ensures a smooth change, values previous efforts, and supports students in finishing their education successfully.
        </p>
      </motion.div>
    </section>
  );
}
