
import { motion, useReducedMotion } from "framer-motion";

function AnnouncementBar() {
  const shouldReduceMotion = useReducedMotion();

  const message = (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      <span className="text-xs font-medium tracking-[0.2em]">
       <span className="font-bold"> KISZARA  </span>— ELEGANCE, REDEFINED.
      </span>

      <span className="text-[#A66D70]">✦</span>

      <span className="text-xs font-medium tracking-[0.2em]">
        DISCOVER YOUR NEXT FAVOURITE LOOK.
      </span>

      <span className="text-[#A66D70]">✦</span>
    </div>
  );

  return (
    <div
      className="overflow-hidden bg-[#202020] py-3 text-[#FAF8F5]"
      aria-label="KISZARA  announcements"
    >
       <div className="mx-auto w-[90%] overflow-hidden sm:w-[80%] lg:w-[70%]">  {/* ye 30% padding ke liye hai  */}

            {shouldReduceMotion ? (
        <div className="flex justify-center">{message}</div>
      ) : (
        <motion.div
          className="flex w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {message}
          <div aria-hidden="true">{message}</div>
        </motion.div>
      )}

        </div>

      
    </div>
  );
}

export default AnnouncementBar;
