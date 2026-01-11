import useAuthStore from "../store/auth.store";

const useAuth = () => {
  return useAuthStore();
};

export default useAuth;