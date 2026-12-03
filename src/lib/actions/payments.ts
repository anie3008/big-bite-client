const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

export const subscriptionVerify = async (sessionId: string) => {
    const response = await fetch(`${BASE_URL}/payments/subscription-verify`,{
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({sessionId}),
    });
    const responseText = await response.text();

  if (!response.ok) {
    throw new Error(`Backend error (${response.status}): ${responseText.slice(0, 300)}`);
  }

  try {
    return JSON.parse(responseText);
  } catch {
    throw new Error("Backend returned HTML or invalid JSON instead of JSON.");
  }
}

// export const getAllTransactions = async () => {
//   const response = await fetch(`${BASE_URL}/payments`);

//   if (!response.ok) {
//     throw new Error("Failed to fetch transactions");
//   }

//   return response.json();
// };