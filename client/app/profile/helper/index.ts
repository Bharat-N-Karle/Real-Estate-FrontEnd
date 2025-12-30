import { enUS } from "date-fns/locale";
import { format } from "date-fns";

const formatFullDate = (dateString: string) => {
  return format(new Date(dateString), "dd MMMM yyyy", {
    locale: enUS,
  });
};

export { formatFullDate };
