import { Clerk } from "@clerk/clerk-js";

let clerkInstance: Clerk | null = null;

export async function initClerk() {
  if (clerkInstance) {
    return clerkInstance;
  }

  const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

  if (!publishableKey) {
    console.warn("Clerk publishable key not found. Authentication features will be disabled.");
    return null;
  }

  clerkInstance = new Clerk(publishableKey);
  await clerkInstance.load();

  // Mount the user button to the profile button element
  if (clerkInstance.user) {
    const profileButton = document.getElementById("clerk-profile-button");
    if (profileButton) {
      clerkInstance.mountUserButton(profileButton);
    }
  }

  return clerkInstance;
}

export function getClerk() {
  return clerkInstance;
}
