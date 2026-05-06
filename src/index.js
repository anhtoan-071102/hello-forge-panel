import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

resolver.define('getIssueDetails', async (req) => {
  const issueKey = req.context.extension.issue.key;
  
  // In toàn bộ context để thấy Forge cung cấp những gì
  console.info(JSON.stringify({ level: "info", message: "Full context", context: req.context }));

  console.info(JSON.stringify({
    level: "info",
    message: "Fetching issue details",
    issueKey: issueKey
  }));

  try {
    const response = await api.asApp().requestJira(
      route`/rest/api/3/issue/${issueKey}?fields=summary,status,assignee`
    );

    if (!response.ok) {
      console.error(JSON.stringify({
        level: "error",
        message: "Jira API call failed",
        status: response.status,
        issueKey: issueKey
      }));
      throw new Error(`Jira API error: ${response.status}`);
    }

    const data = await response.json();
    
    return {
      summary: data.fields.summary,
      status: data.fields.status.name,
      assignee: data.fields.assignee ? data.fields.assignee.displayName : 'Unassigned'
    };
  } catch (error) {
    console.error(JSON.stringify({
      level: "error",
      message: "Unexpected error",
      error: error.message
    }));
    throw error;
  }
});

export const handler = resolver.getDefinitions();