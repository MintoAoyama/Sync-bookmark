# Sync-bookmark

Google Apps Script to sync bookmarks tagged `[あとで読む]` in Hatena Bookmark to [Buoy](https://github.com/MintoAoyama/buoy).

## Script Properties

| Key | Required | Description |
| --- | --- | --- |
| `HATENA_CONSUMER_KEY` | Yes | Hatena OAuth consumer key |
| `HATENA_CONSUMER_SECRET` | Yes | Hatena OAuth consumer secret |
| `BUOY_API_TOKEN` | Yes | API token issued in Buoy settings (`bookmarks:write`) |
| `BUOY_API_URL` | No | Buoy endpoint URL (default: `https://buoy.mintoaoyama.com/api/v1/bookmarks`) |
| `MUTE_DOMAINS` | No | Comma-separated domains to exclude from syncing |
| `LAST_EID` | Auto | Latest processed Hatena Bookmark entry ID (updated automatically) |

## Notes

- Hatena OAuth setup reference (originally written for Instapaper): [Google App Script で実現する「はてなブックマークに"あとで読む"で保存すると Instapaper に同期する仕組み」](https://zenn.dev/minto/articles/ab2237c98a31d1)
