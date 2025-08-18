import { motion } from "framer-motion";
import CommunityStories from "../../../../ComunityStories";
import Collaps from "../../shared/Collaps";
import Distribute from "../../shared/Distribute/distribute";
import FeaturedDonation from "../../shared/FeaturedDonation";
import HomePage from "../../shared/HomePage/HomePage";
import Banner from "../../shared/Navbar/Banner/Banner";
import TestimonialsAndExperts from "../../shared/Distribute/TestimonialsAndExperts";
import MeetOurExperts from "../../shared/Distribute/MeetOurExperts";

export default function Home() {
  return (
    <>
      {/* Banner */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <Banner />
      </motion.div>

      {/* HomePage Section */}
      <motion.div
        className="my-14"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <HomePage />
      </motion.div>

      {/* Distribute Section */}
      <motion.div
        className="my-14"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <Distribute />
      </motion.div>
       <motion.div
        className="my-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
      <TestimonialsAndExperts/>
      </motion.div>
          <motion.div
        className="my-14"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
      <MeetOurExperts/>
      </motion.div>

      {/* Community Stories Section */}
      <motion.div
        className="my-14"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <CommunityStories />
      </motion.div>

      {/* Collaps Section */}
      <motion.div
        className="my-14"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <Collaps />
      </motion.div>

      {/* Featured Donation Section */}
      {/* <motion.div
        className="my-16"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <FeaturedDonation />
      </motion.div> */}
    </>
  );
}
