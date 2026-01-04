
import React from "react";
import { Transition } from "@headlessui/react";
import { IAlertProps, IAlertSeverity } from "./type";
import { FaCheckCircle, FaExclamationTriangle, FaTimesCircle, FaInfoCircle } from "react-icons/fa";

const getAlertIcon = (severity: IAlertSeverity) => {
  switch (severity) {
    case "success":
      return <FaCheckCircle className="text-white text-6xl bg-[#4BB543]" />;
    case "error":
      return <FaTimesCircle className="text-white text-6xl bg-[#F44336]" />;
    case "warning":
      return <FaExclamationTriangle className="text-warning-150 text-6xl" />;
    case "info":
      return <FaTimesCircle className="text-white text-6xl bg-[#F44336]" />;
    default:
      return <FaInfoCircle className="text-blue-500 text-6xl" />;
  }
};

const getAlertText = (severity: IAlertSeverity) => {
  switch (severity) {
    case "success":
      return <h1 className="font-semibold text-gray-600">SUCCESS!</h1>;
    case "error":
      return <h1 className="font-semibold text-gray-600">Oops...</h1>;
    case "warning":
      return <div></div>;
    default:
      return <h1></h1>
  }
}

const Alert = React.forwardRef<HTMLDivElement, IAlertProps>((props, ref) => {
  const { severity = "success", message, closealert, children, ...rest } = props;
  const [isShowing, setIsShowing] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => setIsShowing(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const getAlertColour = () => {
    switch (severity) {
      case "error":
        return { bg: "bg-[#F44336]", color: "text-gray-600", border: "border-error-150" };
      case "success":
        return { bg: "bg-[#4BB543]", border: "border-success-150", color: "text-gray-600" };
      case "warning":
        return { bg: "bg-warning-50", border: "border-warning-150", color: "text-gray-600" };
      case "info":
        return { bg: "bg-[#F44336]", color: "text-gray-600", border: "border-error-150" };
      default:
        return { bg: "bg-error-50", border: "border-error-150", color: "text-gray-600" };
    }
  };

  return (
    // <Transition
    //   show={isShowing}
    //   enter="transition ease-linear duration-300"
    //   enterFrom="opacity-0 x-95"
    //   enterTo="opacity-100 x-100"
    //   leave="transition ease-linear duration-150"
    //   leaveFrom="opacity-100 x-100"
    //   leaveTo="opacity-0 x-90"
    // >
    <div className="flex items-center justify-center">
      <div
        className={` rounded-md flex flex-col w-[80%] md:w-[30%] border absolute top-[15rem] z-[5000] items-center `}
        role="alert"
        ref={ref}
        {...rest}
      >
        <div className={`alert-icon  py-4  w-full flex items-center justify-center ${getAlertColour().bg}`}>
          {getAlertIcon(severity)}
        </div>
        <div className={`alert-message px-2 py-4  w-full bg-white ${getAlertColour().color}`}>
          <div className="flex justify-center items-center ">
            {getAlertText(severity)}
          </div>

          <div className="flex justify-center items-center text-center text-gray-600 font-normal">{children || message}</div>
          <div className="flex justify-center gap-2">
            {severity === "info" && (
              <div>
                <button
                  className={`${getAlertColour().bg} mt-4 text-white px-4 py-2 font-medium rounded-md transition`}
                  onClick={() => closealert?.({ message: "", severity: null })}
                >
                  Cancel
                </button>
              </div>
            )}
            <button
              className={`${getAlertColour().bg} mt-4 text-white px-4 py-2 font-medium rounded-md transition`}
              onClick={() => closealert?.({ message: "", severity: null })}
            >
              Okay
            </button>
          </div>
        </div>
      </div>
    </div>


  );
});

Alert.displayName = "Alert";

export default Alert;
