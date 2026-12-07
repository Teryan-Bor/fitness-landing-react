import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactFormType } from "@/utils/contactSchema";
import ContactUsPageGraphic from "@/assets/images/ContactUsPageGraphic.png";
// import { register } from "module";
import TextInput from "../formElements/TextInput";
import { motion } from "framer-motion";
import Heading from "@/utils/Heading";
import {
  baseMotion,
  slideLeft,
  slideRight,
  slideUp,
  withDelay,
} from "@/utils/motionPresets";

const BASEURL = "https://formsubmit.co/ajax/";

const ConctactUs = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<ContactFormType>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const onSubmit = async (data: ContactFormType) => {
    try {
      const response = await fetch(`${BASEURL}${data.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success === "true") {
        reset();
      } else {
        console.error("Form Submit response:", result);
      }
    } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        throw new Error(`Error submitting form: ${message}`, { cause: error });
    }

    setTimeout(() => {
      // alert("Thank you for your message");
      // reset();
    }, 1000);
  };

  return (
    <section id="contactus" className="mx-auto w-5/6 pb-32 pt-24">
      <motion.div
        {...baseMotion}
        transition={{ duration: 0.6 }}
        variants={slideLeft}
        className="md:w-3/5"
      >
        <Heading>
          <span className="text-member-primary">JOIN NOW</span> TO GET IN SHAPE
        </Heading>
        <p className="my-5">
          Lorem ipsum dolor sit amet consectetur adipiscing elit. Sit amet
          consectetur adipiscing elit quisque faucibus ex. Adipiscing elit
          quisque faucibus ex sapien vitae pellentesque.
        </p>
      </motion.div>
      <div className="mt-10 justify-between gap-8 md:flex">
        <motion.div
          {...baseMotion}
          variants={slideLeft}
          transition={{ duration: 0.4 }}
          className="mt-10 basis-3/5 md:mt-0"
        >
          <form
            action=""
            className="relative z-[2]"
            onSubmit={handleSubmit(onSubmit)}
          >
            <TextInput
              placeholder="NAME"
              register={register("name")}
              error={errors.name}
            />
            <TextInput
              type="email"
              placeholder="EMAIL"
              register={register("email")}
              error={errors.email}
            />
            <TextInput
              className="resize-none"
              type="textarea"
              placeholder="MESSAGE"
              register={register("message")}
              error={errors.message}
            />
            <button
              className="cursor-pointer mt-5 rounded-lg bg-yellow-400 font-semibold px-20 py-3 animate transition duration-500 hover:text-white hover:bg-amber-600"
              type="submit"
            >
              Submit
            </button>
            {isSubmitSuccessful && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4 text-green-400 text-left font-semibold"
              >
                Your message has been successfulled!
              </motion.p>
            )}
          </form>
        </motion.div>
        <div className="mt-10 basis-2/5 md:mt-0">
          <motion.div
            {...baseMotion}
            variants={slideRight}
            transition={{ duration: 0.7 }}
            className="w-full relative before:absolute before:-bottom-20 before:-right-10 before:z-[1] md:before:content-evolvetext"
          >
            <img
              className="w-full relative z-[2]"
              src={ContactUsPageGraphic}
              alt="Contact Us Page Graphic"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ConctactUs;
