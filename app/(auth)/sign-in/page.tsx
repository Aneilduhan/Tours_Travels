"use client";

import useAuth from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { ChangeEvent, useState, type SubmitEventHandler } from "react";
import { toast } from "react-toastify";

type SignInFormData = {
  email: string;
  password: string;
};

const initFormData = { email: "", password: "" };
const Login = () => {
  const navigate = useRouter();
  const [formData, setFormData] = useState<SignInFormData>(initFormData);

  const { login: authLogin } = useAuth();

  const handleFormChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const submitHandler: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    try {
      const res = await authLogin(formData.email, formData.password);
      if (res === true) {
        toast.success(`Login Successful!`);
        navigate.push("/");
      }
    } catch (err) {
      console.log("error", err);

      toast.error("invaild credentials");
    }
    setFormData(initFormData);
  };

  return (
    <div className="min-h-screen bg flex items-center justify-center px-4 py-10">
      {/* Background Blur */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-violet-500/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-0 w-72 h-72 bg-cyan-500/30 rounded-full blur-3xl" />
      </div>

      <div className="w-full mt-10">
        <div className=" w-1/2 mx-auto max-w-sm p-4 bg-white border border-gray-200 rounded-lg shadow-2xl sm:p-6 md:p-8 dark:bg-gray-800 dark:border-gray-700">
          <form onSubmit={submitHandler}>
            <h5 className="text-xl font-medium text-gray-900 dark:text-white">
              Sign to our plateform
            </h5>
            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm dark:text-white"
              >
                <br />
                Your Email
              </label>
              <input
                type="text"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleFormChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                placeholder="name@company.com"
                required
              />
            </div>
            <br />
            <div>
              <label
                htmlFor="password"
                className="block text-sm mb-2 font-medium text-gray-900 dark:text-white"
              >
                Your Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                placeholder="*******"
                value={formData.password}
                onChange={handleFormChange}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                required
              />
            </div>
            <br />
            <div className="flex items-start mb-2">
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="remember"
                    type="checkbox"
                    // defaultValue=""
                    className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50  dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800"
                  />
                </div>
                <label
                  htmlFor="remember"
                  className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300"
                >
                  Remember me
                </label>
              </div>
              <a
                href="#"
                className="ms-auto text-sm text-blue-700 hover:underline dark:text-blue-500"
              >
                Forgot Password?
              </a>
            </div>
            <button
              type="submit"
              className="w-full cursor-pointer text-white bg-blue-600 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5
             py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-500 dark:focus:ring-blue-800"
            >
              Login
            </button>
            <div
              className="text-sm font-medium text-gray-500 dark:text-gray-300 cursor-pointer mt-2
          "
            >
              Registered now?{" "}
              <a
                href="#"
                className="text-blue-700 hover:underline dark:text-blue-500"
              >
                Create account
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
