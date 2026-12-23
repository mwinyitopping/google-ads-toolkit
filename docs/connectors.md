# Connect Google Ads (optional)

You do not need this. Every skill works with an export from Google Ads, and an export is the quickest way to start. The connector only saves you the download: Claude reads the numbers from the account itself.

Google makes an official one, called the Google Ads MCP server. The facts below come from Google's own pages and its published code, read on 23 December 2026. Google released version 0.0.7 on 14 December 2026 and changes it often, so check the links at the end.

**Who can set it up:** someone comfortable with a terminal. We found no ready-made address from Google that you can paste into Claude. You run it on your computer, or your team hosts it.

## What it can and cannot do

| | |
|-|-|
| **Reads** | Campaigns, ads, search terms, costs and results |
| **Can change, unless you turn it off** | Add and remove negative keywords and negative lists. Create, edit and remove labels. Create assets. Upload videos to YouTube |
| **Cannot change** | Budgets, bids, campaigns, ads and the keywords you bid on |

Google's version asks for a dry run and then a confirmation before each change. Google says that check is not access control. Removing the wrong negative keyword can still cost money, so **set it to read only**. The steps below do that.

## Three rules

1. **Read only.** Use the settings file below. It removes every tool that can change something.
2. **A person makes every change.** Claude suggests, and you make the change in Google Ads.
3. **Check that you may share the data.** Whatever the connector reads goes to Claude. Google also collects usage statistics from the server.

## What you need

- Python 3.11 or newer, [pipx](https://pipx.pypa.io/stable/#install-pipx) and Google's [gcloud tool](https://cloud.google.com/sdk/docs/install)
- A Google Cloud project with the [Google Ads API](https://console.cloud.google.com/apis/library/googleads.googleapis.com) turned on
- **Explorer** access for that project. Without it, the connector only works with test accounts. On the Google Ads API overview page in Google Cloud, expand "Upgrade access level" and click "Apply for access". Google says the review is automated and mostly ends in approval

You do not need a developer token. Google ended those on 9 September 2026. Explorer access does not include Keyword Planner data, so bring that as an export.

## Claude Code, read only

**1. Save this as `google-ads-read-only.yaml`.**

```yaml
namespaces:
  customers: true
  search: true
  metadata: true
  labels: false
  assets: false
  criteria: false
```

**2. Sign in.** Create a desktop OAuth client in Google Cloud ([Google's steps](https://support.google.com/cloud/answer/15549257)), download its file, then run:

```
gcloud auth application-default login --scopes=https://www.googleapis.com/auth/adwords,https://www.googleapis.com/auth/cloud-platform --client-id-file=YOUR_CLIENT_FILE.json
```

It prints where it saved your credentials. You need that path next. Keep the file private. If you can, sign in with a Google account that has read only access to Google Ads.

**3. Add the connector,** with the full path to each file:

```
claude mcp add google-ads --scope user -e "GOOGLE_APPLICATION_CREDENTIALS=/full/path/to/credentials.json" -e "GOOGLE_CLOUD_PROJECT=YOUR_PROJECT_ID" -e "GOOGLE_ADS_MCP_TOOLS_CONFIG=/full/path/to/google-ads-read-only.yaml" -- pipx run --spec google-ads-mcp==0.0.7 google-ads-mcp
```

If you reach the account through a manager account, also add `-e "GOOGLE_ADS_LOGIN_CUSTOMER_ID=YOUR_MANAGER_ID"` before the `--`.

**4. Check it.** Start Claude Code and type `/mcp`. The google-ads entry should show three tools: list customers, search, and field details. If you see more, the settings file was not found.

**5. Ask.** "List the Google Ads accounts I can reach." Then: "Audit account 1234567890 for the last 90 days."

To remove it: `claude mcp remove google-ads --scope user`

## Claude app

This takes more work. Your team has to host the server, for example on Google Cloud Run, with the same read only settings file, and allow Claude's address `https://claude.ai/api/mcp/auth_callback`. Follow [Google's hosting steps](https://github.com/googleads/google-ads-mcp#google-cloud-run-deployment).

Then in Claude, open [Connectors](https://claude.ai/customize/connectors), click **Add**, then **Add custom connector**, and paste your own address. On Team and Enterprise plans, an owner adds it first. The Free plan allows one custom connector. ([Claude's steps](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp))

If that is too much, use an export.

## What we tested

On 23 December 2026 we started version 0.0.7 with and without the settings file. With it, only the three reading tools were there. Without it there were nine, and six of them can change something. Claude Code accepted the command above. We have not signed in to a real Google Ads account with it, and we have not tried the hosted version.

## Sources

[Google's guide](https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server) (updated 16 December 2026) · [The server's own page](https://github.com/googleads/google-ads-mcp) · [Access levels](https://developers.google.com/google-ads/api/docs/api-policy/access-levels) (updated 14 December 2026)
