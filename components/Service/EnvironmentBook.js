import { setCookie } from 'cookies-next';

export async function createuser(data) {
  console.log('postvin',data);
    const response = await fetch(`https://admin.shankariasacademy.com/siaadminpanel/web/form/submit?formType=`+data.fields.formType, {
        method: 'POST',
        headers: {'Content-Type': 'application/json','Access-Control-Allow-Origin': '*'},
        body: JSON.stringify(data)
      })
      if (await !response.ok) {
        const message = `An error has occured: ${response.status}`;
      throw new Error(message);
    }
      const responseData=await response.json();
      setCookie('OtpToken', responseData.data[0].id,{secure: false,maxAge: 60 * 30,sameSite: "strict",path: "/"});
      return responseData;
}

export const createPaymentOrder = async (data) => {
  const token = "NDp4UVRybXJ6Zktvd3c=";

  try {
    const response = await fetch("https://www.shankariasacademy.com/blog/wp-json/api/v2/newpaymentorder", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      mode: "cors",
      cache: "no-cache",
      body: JSON.stringify(data),
    });

    const result = await response.json();
    return result;
  } catch (error) {
    console.error("Error creating payment order:", error);
    return { status: "error", message: "Payment request failed" };
  }
};
