import React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { authServices } from "../../../services/authServices";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface RegisterFormProps {
  onSwitch: () => void;
}

const registerSchema = z
  .object({
    fullname: z.string().min(2, "Fullname must be at least 2 characters"),
    email: z.email(),
    password: z.string().min(6, "Password must be at least 6 characters"),
    verificationPassword: z
      .string()
      .min(6, "Password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.verificationPassword, {
    message: "Passwords do not match",
    path: ["verificationPassword"],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterForm: React.FC<RegisterFormProps> = ({ onSwitch }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const mutation = useMutation({
    mutationFn: authServices.register,
    onSuccess: () => {
      toast.success("Registration successful! Please log in.");
      onSwitch();
    },
    onError: (error) => {
      toast.error(error.message || "Registration failed. Please try again.");
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    mutation.mutate(data);
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label
            htmlFor="fullname"
            className="block text-sm/6 font-medium text-gray-900"
          >
            fullname
          </label>
          <div className="mt-2">
            <input
              {...register("fullname")}
              id="fullname"
              name="fullname"
              type="text"
              required
              autoComplete="fullname"
              className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
            />
          </div>
          {errors.fullname && (
            <p className="mt-1 text-sm text-red-600">
              {errors.fullname.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm/6 font-medium text-gray-900"
          >
            Email address
          </label>
          <div className="mt-2">
            <input
              {...register("email")}
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="block text-sm/6 font-medium text-gray-900"
            >
              Password
            </label>
          </div>
          <div className="mt-2">
            <input
              {...register("password")}
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
            />
          </div>
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="verificationPassword"
              className="block text-sm/6 font-medium text-gray-900"
            >
              Confirmation Password
            </label>
          </div>
          <div className="mt-2">
            <input
              {...register("verificationPassword")}
              id="verificationPassword"
              name="verificationPassword"
              type="password"
              required
              autoComplete="current-password"
              className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
            />
          </div>
          {errors.verificationPassword && (
            <p className="mt-1 text-sm text-red-600">
              {errors.verificationPassword.message}
            </p>
          )}
        </div>

        <div>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            {mutation.isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              "Create an account"
            )}
          </button>
        </div>
      </form>

      <p className="mt-10 text-center text-sm/6 text-gray-500">
        Have an account?{" "}
        <p
          onClick={onSwitch}
          className="font-semibold text-indigo-600 hover:text-indigo-500"
        >
          Sign in
        </p>
      </p>
    </div>
  );
};

export default RegisterForm;
