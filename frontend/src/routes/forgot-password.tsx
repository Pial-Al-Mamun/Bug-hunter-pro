import { zodResolver } from "@hookform/resolvers/zod";
import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import z from "zod";

export const Route = createFileRoute("/forgot-password")({
  component: RouteComponent,
});

const formSchmema = z.object({
  email: z.email(),
});

function RouteComponent() {
  const form = useForm<z.infer<typeof formSchmema>>({
    resolver: zodResolver(formSchmema),
    defaultValues: {
      email: "",
    },
  });
  const onSubmit = async (data: z.infer<typeof formSchmema>) => {
    // Handle forgot password logic here
  };
  return <div>Hello "/forgot-password"!</div>;
}
