import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

resolver.define('getIssueDetails', async (req) => {
  const functionName = 'getIssueDetails';
  const issueKey = req.context.extension.issue.key;
  const accountId = req.context.accountId;
  const startTime = Date.now();

  // Log point 1: Function được gọi
  console.info(JSON.stringify({
    level: "info",
    logPoint: 1,
    message: "Function invoked",
    functionName,
    issueKey,
    accountId
  }));

  try {
    const endpoint = `/rest/api/3/issue/${issueKey}?fields=summary,status,assignee`;

    // Log point 2: API request được gửi
    console.info(JSON.stringify({
      level: "info",
      logPoint: 2,
      message: "Sending API request",
      endpoint
    }));

    const response = await api.asApp().requestJira(
      route`/rest/api/3/issue/${issueKey}?fields=summary,status,assignee`
    );

    if (!response.ok) {
      console.error(JSON.stringify({
        level: "error",
        message: "Jira API call failed",
        status: response.status,
        issueKey
      }));
      throw new Error(`Jira API error: ${response.status}`);
    }

    const data = await response.json();
    const result = {
      summary: data.fields.summary,
      status: data.fields.status.name,
      assignee: data.fields.assignee ? data.fields.assignee.displayName : 'Unassigned'
    };

    // Log point 3: Function hoàn thành thành công
    console.info(JSON.stringify({
      level: "info",
      logPoint: 3,
      message: "Function completed successfully",
      functionName,
      durationMs: Date.now() - startTime,
      result: {
        summary: result.summary,
        status: result.status,
        assignee: result.assignee
      }
    }));

    return result;
  } catch (error) {
    console.error(JSON.stringify({
      level: "error",
      message: "Unexpected error",
      functionName,
      durationMs: Date.now() - startTime,
      error: error.message
    }));
    throw error;
  }
});

export const handler = resolver.getDefinitions();