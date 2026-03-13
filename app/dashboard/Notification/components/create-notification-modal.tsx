"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import React from "react";
import { SubmitHandler, useForm } from "react-hook-form";

interface NotificationFormInputs {
  title: string;
  description: string;

  when?: string;
}

interface CreateNotificationModalProps {
  showCreateModal: boolean;
  setShowCreateModal: (value: boolean) => void;
  onSubmitNotification: (data: NotificationFormInputs) => void;
}

const CreateNotificationModal: React.FC<CreateNotificationModalProps> = ({
  showCreateModal,
  setShowCreateModal,
  onSubmitNotification,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<NotificationFormInputs>();

  // watch type value
//   const selectedType = watch("type");

  const onSubmit: SubmitHandler<NotificationFormInputs> = (data) => {
    onSubmitNotification(data);
    reset(); // form reset after submit
    setShowCreateModal(false);
  };

  if (!showCreateModal) return null; // modal hidden if false

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/25">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          onClick={() => setShowCreateModal(false)}
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4">Create Notification</h2>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <Input
            label="Title"
            {...register("title", { required: true })}
            placeholder="Enter notification title"
            error={errors.title && "Title is required"}
          />

          <Textarea
            label="Description"
            {...register("description", { required: true })}
            placeholder="Enter notification description"
            error={errors.description && "Description is required"}
          />

          {/* Normal HTML select */}
          {/* <div className="flex flex-col">
            <label htmlFor="type" className="text-sm font-medium text-gray-700 mb-1">
              Type
            </label>
            <select
              id="type"
              {...register("type", { required: true })}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500"
              defaultValue=""
            >
              <option value="" disabled>
                Select type
              </option>
              <option value="instant">Instant</option>
              <option value="schedule">Schedule</option>
            </select>
            {errors.type && (
              <span className="text-red-500 text-xs mt-1">Type is required</span>
            )}
          </div> */}

          {/* Show datetime only if type === "schedule" */}
          {/* {selectedType === "schedule" && (
            <Input
              type="datetime-local"
              label="When"
              {...register("when", { required: true })}
              placeholder="Select date and time"
              error={errors.when && "Date & time is required for schedule"}
            />
          )} */}

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button type="submit">Create</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateNotificationModal;