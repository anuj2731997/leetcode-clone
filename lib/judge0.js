import axios from "axios";

export function getJudge0LanguageId(language) {
    const languageMap = {
        "PYTHON": 71,
        "JAVASCRIPT": 63,
        "JAVA": 62,
        "CPP": 54,
        "GO": 60,
    };
    return languageMap[language.toUpperCase()];
}

export function getLanguageName(languageId) {
    const LANGUAGE_NAMES = {
      74: "TypeScript",
      63: "JavaScript",
      71: "Python",
      62: "Java",
    };
    return LANGUAGE_NAMES[languageId] || "Unknown";
  }

  /**
 * Fetch submission result from Judge0
 *
 * ⚠️ RapidAPI NOTE:
 * If you are using RapidAPI instead of self-hosted Judge0:
 *
 * GET URL:
 * `${process.env.JUDGE0_API_URL}/submissions/batch?token=${token}`
 *
 * You must also include headers:
 * {
 *   "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
 *   "X-RapidAPI-Host": process.env.RAPIDAPI_HOST
 * }
 *
 * Docs:
 * https://rapidapi.com/judge0-official/api/judge0-ce/playground/apiendpoint_2553301e-31a9-47e9-b8e9-82148465c885
 */

export async function getJudge0Result(token) {
    let result;
    while (true) {
        const response = await axios.get(`${process.env.JUDGE0_API_URL}/submissions/${token}`, {
            // 🔹 Uncomment this if using RapidAPI
                // headers: {
                //   "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
                //   "X-RapidAPI-Host": process.env.RAPIDAPI_HOST,
                // }
        });
        result = response.data;
        if (result.status.id !== 1 && result.status.id !== 2) break;
        await new Promise((resolve) => setTimeout(resolve, 1000));
    }
    return result;
}


export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));



/**
 * Execute multiple submissions
 *
 * ⚠️ RapidAPI NOTE:
 * If using RapidAPI, change POST URL to:
 * `${process.env.JUDGE0_API_URL}/submissions/batch`
 *
 * Also include headers:
 * {
 *   "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
 *   "X-RapidAPI-Host": process.env.RAPIDAPI_HOST
 * }
 *
 * Docs:
 * https://rapidapi.com/judge0-official/api/judge0-ce/playground/apiendpoint_2553301e-31a9-47e9-b8e9-82148465c885
 */




export async function executeSubmissions(submissions) {
  const results = await Promise.all(
    submissions.map(async (s) => {
      const { data } = await axios.post(
        `${process.env.JUDGE0_API_URL}/submissions`,
        {
          source_code: s.source_code,
          language_id: s.language_id,
          stdin: s.stdin,
          expected_output: s.expected_output,
        },
        {
          params: {
            base64_encoded: false,
            wait: true, 
          },
          headers: {
            "Content-Type": "application/json",
               // 🔹 Uncomment if using RapidAPI
            // "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
            // "X-RapidAPI-Host": process.env.RAPIDAPI_HOST,
          },
        }
      );

      return data;
    })
  );

  return results;
}