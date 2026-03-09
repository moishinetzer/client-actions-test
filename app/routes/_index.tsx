import type { MetaFunction } from "@remix-run/node";
import { ClientActionFunctionArgs, Form } from "@remix-run/react";

export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};

export async function clientAction({
  params,
  request,
  serverAction,
}: ClientActionFunctionArgs) {
  // Trigger a push notification to the client:
  // Docs: Push API
  // The Push API gives web applications the ability to receive messages pushed to them from a server, whether or not the web app is in the foreground, or even currently loaded, on a user agent. This lets developers deliver asynchronous notifications and updates to users that opt in, resulting in better engagement with timely new content.":
  console.log({ params, request, serverAction });
  const result = await new PushManager().permissionState();
  if (result === "granted") {
    console.log("Notification permission granted!");
  }
  console.log({ result });
  return null;
}

export default function Index() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
      <h1>Welcome to Remix</h1>
      <Form method="post">
        <input name="name" placeholder="What's your name?" />
        <button type="submit">Submit</button>
      </Form>
      <ul>
        <li>
          <a
            target="_blank"
            href="https://remix.run/tutorials/blog"
            rel="noreferrer"
          >
            15m Quickstart Blog Tutorial
          </a>
        </li>
        <li>
          <a
            target="_blank"
            href="https://remix.run/tutorials/jokes"
            rel="noreferrer"
          >
            Deep Dive Jokes App Tutorial
          </a>
        </li>
        <li>
          <a target="_blank" href="https://remix.run/docs" rel="noreferrer">
            Remix Docs
          </a>
        </li>
      </ul>
      <button
        onClick={() => Notification.requestPermission().then(() => alert("ok"))}
      >
        ok
      </button>
    </div>
  );
}
