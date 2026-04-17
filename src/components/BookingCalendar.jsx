import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, ChevronLeft, ChevronRight, Clock3 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const services = [
  { id: "gel", name: "Premium Gel Manicure", duration: "60 min" },
  { id: "extension", name: "Nail Extension + Art", duration: "90 min" },
  { id: "bridal", name: "Bridal Nail Styling", duration: "120 min" },
];

const slotsByTimeOfDay = {
  morning: ["10:00 AM", "11:15 AM"],
  afternoon: ["12:30 PM", "02:00 PM", "03:30 PM", "05:00 PM"],
};

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const isSameDay = (dateA, dateB) =>
  dateA.getFullYear() === dateB.getFullYear() &&
  dateA.getMonth() === dateB.getMonth() &&
  dateA.getDate() === dateB.getDate();

const formatMonthYear = (date) =>
  date.toLocaleDateString("en-US", { month: "long", year: "numeric" });

export default function BookingCalendar() {
  const topRef = useRef(null);
  const [step, setStep] = useState(1);
  const [activeMonth, setActiveMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [contactInfo, setContactInfo] = useState({
    name: "",
    phone: "",
    instagram: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState({ type: "", message: "" });

  const monthDates = useMemo(() => {
    const year = activeMonth.getFullYear();
    const month = activeMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const firstGridDay = new Date(firstDay);
    firstGridDay.setDate(firstDay.getDate() - firstDay.getDay());

    return Array.from({ length: 42 }, (_, index) => {
      const date = new Date(firstGridDay);
      date.setDate(firstGridDay.getDate() + index);
      return date;
    });
  }, [activeMonth]);

  const availableSlots = useMemo(() => {
    if (!selectedDate) {
      return { morning: [], afternoon: [] };
    }

    const day = selectedDate.getDay();
    if (day === 0) {
      return { morning: [], afternoon: [] };
    }
    if (day === 6) {
      return {
        morning: slotsByTimeOfDay.morning,
        afternoon: ["12:30 PM", "02:00 PM"],
      };
    }
    return slotsByTimeOfDay;
  }, [selectedDate]);

  const canGoStepTwo = selectedService.length > 0;
  const canGoStepThree = selectedDate && selectedSlot;
  const canSubmit =
    contactInfo.name.trim() && contactInfo.phone.trim() && contactInfo.instagram.trim();

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  const handleMonthChange = (direction) => {
    setActiveMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + direction, 1));
  };

  const handleDatePick = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const chosen = new Date(date);
    chosen.setHours(0, 0, 0, 0);
    if (chosen < today) {
      return;
    }

    setSelectedDate(date);
    setSelectedSlot("");
  };

  const handleSlotPick = (slot) => {
    setSelectedSlot(slot);
    setStep(3);
  };

  const handleBooking = async (event) => {
    event.preventDefault();
    if (!canSubmit) {
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setSubmitState({
        type: "error",
        message: "Web3Forms key is missing. Add VITE_WEB3FORMS_ACCESS_KEY in .env.",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitState({ type: "", message: "" });

    const payload = {
      access_key: accessKey,
      from_name: "Miss Nailpolish Booking Form",
      subject: `New Booking: ${selectedService} (${selectedSlot})`,
      service_name: selectedService,
      booking_date: selectedDate?.toDateString(),
      booking_slot: selectedSlot,
      client_name: contactInfo.name,
      client_phone: contactInfo.phone,
      client_instagram: contactInfo.instagram,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!result.success) {
        throw new Error(result.message || "Web3Forms submission failed.");
      }

      setSubmitState({
        type: "success",
        message: "Booking request sent to your email successfully.",
      });
      setStep(1);
      setSelectedService("");
      setSelectedDate(null);
      setSelectedSlot("");
      setContactInfo({ name: "", phone: "", instagram: "" });
    } catch {
      setSubmitState({
        type: "error",
        message: "Unable to send booking email right now. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={topRef}
      id="booking"
      className="rounded-3xl border border-white/50 bg-white/60 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md md:p-8"
    >
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-rose-100/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-700">
            <CalendarDays className="h-3.5 w-3.5" />
            Booking Flow
          </p>
          <h2 className="font-serif text-2xl text-rose-900 md:text-3xl">Book Your Slot</h2>
        </div>
        <div className="rounded-2xl bg-[#FDF2F2] px-3 py-2 text-xs font-medium text-rose-700 md:text-sm">
          Step {step} of 3
        </div>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        {["Select Service", "Choose Slot", "Contact Info"].map((item, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === step;
          const isDone = stepNumber < step;
          return (
            <div
              key={item}
              className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "border-rose-300 bg-rose-50 text-rose-800"
                  : isDone
                    ? "border-rose-100 bg-white text-rose-600"
                    : "border-rose-100 bg-white/70 text-rose-400"
              }`}
            >
              {item}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="service-step"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <div className="grid gap-4">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => {
                    setSelectedService(service.name);
                    setStep(2);
                  }}
                  className={`rounded-2xl border p-5 text-left transition ${
                    selectedService === service.name
                      ? "border-rose-300 bg-rose-50"
                      : "border-rose-100 bg-white hover:border-rose-200"
                  }`}
                >
                  <p className="font-semibold text-rose-900">{service.name}</p>
                  <p className="mt-1 text-sm text-rose-500">{service.duration}</p>
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                disabled={!canGoStepTwo}
                onClick={() => setStep(2)}
                className="rounded-3xl bg-gradient-to-r from-rose-300 to-rose-400 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="slot-step"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
          >
            <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
              <div className="rounded-2xl border border-rose-100 bg-white p-4">
                <div className="mb-4 flex items-center justify-between">
                  <button
                    onClick={() => handleMonthChange(-1)}
                    className="rounded-xl border border-rose-100 p-2 text-rose-700 transition hover:bg-rose-50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <p className="font-semibold text-rose-800">{formatMonthYear(activeMonth)}</p>
                  <button
                    onClick={() => handleMonthChange(1)}
                    className="rounded-xl border border-rose-100 p-2 text-rose-700 transition hover:bg-rose-50"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-rose-400">
                  {weekdays.map((day) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>

                <div className="mt-3 grid grid-cols-7 gap-2">
                  {monthDates.map((date) => {
                    const isCurrentMonth = date.getMonth() === activeMonth.getMonth();
                    const isSelected = selectedDate && isSameDay(date, selectedDate);
                    const dayDate = new Date(date);
                    dayDate.setHours(0, 0, 0, 0);
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    const isPast = dayDate < today;
                    return (
                      <button
                        key={date.toISOString()}
                        onClick={() => handleDatePick(date)}
                        disabled={isPast}
                        className={`h-10 rounded-xl text-sm transition ${
                          isSelected
                            ? "bg-rose-400 text-white"
                            : isCurrentMonth
                              ? "bg-rose-50 text-rose-700 hover:bg-rose-100"
                              : "bg-rose-50/40 text-rose-300"
                        } ${isPast ? "cursor-not-allowed opacity-30" : ""}`}
                      >
                        {date.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-rose-100 bg-white p-4">
                <p className="mb-3 flex items-center gap-2 font-semibold text-rose-800">
                  <Clock3 className="h-4 w-4 text-rose-500" />
                  Available Time Slots
                </p>

                {selectedDate ? (
                  <div className="space-y-4">
                    {Object.entries(availableSlots).map(([period, slots]) => (
                      <div key={period}>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-rose-400">
                          {period}
                        </p>
                        {slots.length > 0 ? (
                          <div className="grid grid-cols-2 gap-2">
                            {slots.map((slot) => (
                              <button
                                key={slot}
                                onClick={() => handleSlotPick(slot)}
                                className={`rounded-xl border px-3 py-2 text-sm transition ${
                                  selectedSlot === slot
                                    ? "border-rose-300 bg-rose-50 text-rose-800"
                                    : "border-rose-100 text-rose-700 hover:bg-rose-50"
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-rose-400">No slots available.</p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-rose-400">Please select a date to view slots.</p>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="rounded-3xl border border-rose-200 px-6 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
              >
                Back
              </button>
              <button
                disabled={!canGoStepThree}
                onClick={() => setStep(3)}
                className="rounded-3xl bg-gradient-to-r from-rose-300 to-rose-400 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.form
            key="contact-step"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleBooking}
            className="rounded-2xl border border-rose-100 bg-white p-5"
          >
            <div className="mb-5 grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-rose-400">
                  Selected Service
                </p>
                <p className="mt-1 text-sm font-medium text-rose-700">{selectedService}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-rose-400">
                  Selected Slot
                </p>
                <p className="mt-1 text-sm font-medium text-rose-700">
                  {selectedDate?.toDateString()} - {selectedSlot}
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex flex-col gap-1 text-sm text-rose-700">
                Full Name
                <input
                  value={contactInfo.name}
                  onChange={(event) =>
                    setContactInfo((prev) => ({ ...prev, name: event.target.value }))
                  }
                  className="rounded-2xl border border-rose-200 bg-rose-50/40 px-4 py-2.5 outline-none ring-rose-200 transition focus:ring-2"
                  placeholder="Your beautiful name"
                  required
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-rose-700">
                Phone Number
                <input
                  value={contactInfo.phone}
                  onChange={(event) =>
                    setContactInfo((prev) => ({ ...prev, phone: event.target.value }))
                  }
                  className="rounded-2xl border border-rose-200 bg-rose-50/40 px-4 py-2.5 outline-none ring-rose-200 transition focus:ring-2"
                  placeholder="+91 98XXXXXX12"
                  required
                />
              </label>
            </div>

            <label className="mt-4 flex flex-col gap-1 text-sm text-rose-700">
              Instagram Handle
              <input
                value={contactInfo.instagram}
                onChange={(event) =>
                  setContactInfo((prev) => ({ ...prev, instagram: event.target.value }))
                }
                className="rounded-2xl border border-rose-200 bg-rose-50/40 px-4 py-2.5 outline-none ring-rose-200 transition focus:ring-2"
                placeholder="@yourhandle"
                required
              />
            </label>

            <div className="mt-6 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-3xl border border-rose-200 px-6 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={!canSubmit || isSubmitting}
                className="rounded-3xl bg-gradient-to-r from-rose-300 to-rose-400 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isSubmitting ? "Sending..." : "Confirm Booking"}
              </button>
            </div>
            {submitState.message && (
              <p
                className={`mt-4 rounded-2xl px-4 py-2 text-sm ${
                  submitState.type === "success"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-rose-50 text-rose-600"
                }`}
              >
                {submitState.message}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
}
