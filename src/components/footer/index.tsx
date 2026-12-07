import Logo from "@/assets/images/Logo.png";
import { footerLinks } from "@/utils/footerLinks";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { baseMotion, slideLeft, slideRight, slideUp, withDelay } from "@/utils/motionPresets";

const Footer = (props: Props) => {
  return (
    <footer className="bg-pink-300 py-16">
      <div className="mx-auto w-5/6 flex flex-col gap-16 md:flex-row md:justify-between">
        <motion.div
          {...baseMotion}
          variants={slideLeft}
          transition={{duration: 0.5}}
          className="mt-16 basis-1/2 md:mt-0">
          <div className="w-[102px]">
            <img src={Logo} alt="Logo"/>
          </div>
          <p className="my-5 text-sm text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet consectetur adipiscing elit quisque faucibus ex. Adipiscing elit quisque faucibus ex sapien vitae pellentesque.
          </p>
          <p className="text-sm text-gray-500">© Evogym All Rights Reserved.</p>
        </motion.div>

        <motion.div
          className="mt-16 basis-1/4 md:mt-0">
          <h4 className="font-bold text-lg text-gray-800">Links</h4>
          {footerLinks && footerLinks.length > 0 && (
            <motion.div
              {...baseMotion}
              variants={slideLeft}
              transition={{duration: 0.9}}
              className="flex flex-col mt-3 gap-2">
              {footerLinks.map((item, idx) => (
                <motion.div
                  {...baseMotion}
                  variants={slideRight}
                  transition={withDelay(idx)}
                >
                  <Link key={idx} to={item.link} className="text-sm text-gray-600 animate hover:text-secondary hover:cursor-pointer">
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.div>

        <motion.div
          {...baseMotion}
          variants={slideRight}
          transition={{duration: 0.7}}
          className="mt-16 basis-1/4 md:mt-0"
        >
          <h4 className="font-bold text-lg text-gray-800">Contact Us</h4>
          <p className="my-3 text-sm text-gray-600">Sit amet consectetur adipiscing elit quisque faucibus ex</p>
          <a href="tel:3334255555" className="text-sm text-gray-700 hover:text-secondary transition duration-300 block">
            (333)425-5555
          </a>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer