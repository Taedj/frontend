import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { colors } from "../../constants/constants";
import useSendEmail from "../../hooks/useSendEmail";
import Button from "../Button/Button";
import Spinner from "../Spinner/Spinner";

const EmailForm = () => {
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const schema = z.object({
    Name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(100, "Name must be at most 100 characters"),
    Email: z.string().email("Invalid email address"),
    Message: z
      .string()
      .min(5, "Message must be at least 5 characters")
      .max(1000, "Message must be at most 1000 characters"),
  });

  type FormData = z.infer<typeof schema>;
  const { mutate, isPending } = useSendEmail();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    setStatusMessage(null);
    mutate(data, {
      onSuccess: () => {
        setStatusMessage({
          type: "success",
          text: "Thank you! Your message has been sent successfully.",
        });
        reset();
      },
      onError: () => {
        setStatusMessage({
          type: "error",
          text: "Could not send your message right now. Please email tidjanizitouni@gmail.com directly.",
        });
      },
    });
  };

  return (
    <form
      className="px-4 sm:px-6 md:px-0 py-0 w-full"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h1 className="m-0 mb-6 text-3xl sm:text-4xl">SEND US A NOTE</h1>
      {statusMessage && (
        <div
          className={`mb-6 rounded-xl px-5 py-4 text-lg font-medium border ${
            statusMessage.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-red-500/10 border-red-500/30 text-red-300"
          }`}
        >
          {statusMessage.text}
        </div>
      )}
      <div className="flex flex-col gap-4 w-full">
        <div className="flex flex-col md:flex-row gap-4 w-full">
          <div className="flex-1">
            <input
              {...register("Name")}
              type="text"
              className="rounded-md p-4 sm:p-6 text-2xl border-0 text-white bg-bg-dark w-full outline-none focus:ring-2 focus:ring-primary"
              placeholder="Name"
              name="Name"
              required
            />
            {errors.Name && (
              <p className="text-red-500 text-sm sm:text-2xl mt-1">
                {errors.Name.message}
              </p>
            )}
          </div>
          <div className="flex-1">
            <input
              {...register("Email")}
              type="email"
              className="rounded-md p-4 sm:p-6 text-2xl border-0 text-white bg-bg-dark w-full outline-none focus:ring-2 focus:ring-primary"
              placeholder="Email"
              name="Email"
              required
            />
            {errors.Email && (
              <p className="text-red-500 text-sm sm:text-2xl mt-1">
                {errors.Email.message}
              </p>
            )}
          </div>
        </div>
        <textarea
          {...register("Message")}
          className="rounded-md p-4 sm:p-6 text-2xl border-0 text-white w-full h-48 sm:h-60 bg-bg-dark outline-none focus:ring-2 focus:ring-primary"
          name="Message"
          placeholder="Tell us more about your needs..."
        />
        {errors.Message && (
          <p className="text-red-500 text-sm sm:text-2xl mt-1">
            {errors.Message.message}
          </p>
        )}
      </div>
      <div className="flex justify-center mt-8 sm:mt-10">
        <Button
          color="white"
          height="5.4rem"
          width="20.5rem"
          backGroundColor={colors.primaryColor}
          hoverBackground={colors.hoverPrimaryColor}
          outline={false}
          disabled={isPending}
        >
          {isPending && <Spinner />}
          Send Message
        </Button>
      </div>
    </form>
  );
};

export default EmailForm;
