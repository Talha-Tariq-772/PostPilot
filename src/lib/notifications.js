import toast from "react-hot-toast";

const politeAria = {
  role: "status",
  "aria-live": "polite",
};

const assertiveAria = {
  role: "alert",
  "aria-live": "assertive",
};

function getToastOptions(id, ariaProps, overrides = {}) {
  return {
    id,
    ariaProps,
    ...overrides,
  };
}

export function notifySuccess(id, message, overrides) {
  return toast.success(message, getToastOptions(id, politeAria, overrides));
}

export function notifyError(id, message, overrides) {
  return toast.error(
    message,
    getToastOptions(id, assertiveAria, {
      duration: 4200,
      ...overrides,
    })
  );
}

