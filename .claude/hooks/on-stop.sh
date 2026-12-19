#!/bin/bash
# .claude/hooks/on-stop.sh
# רץ כש-Claude רוצה לעצור. exit 2 = הבדיקה נכשלה, Claude חוזר לתקן.
# exit 1 לא עובד: Claude Code חושב שה-hook עצמו נשבר ופשוט מסיים.

# רק בסשן ענן — hooks רצים מחוץ ל-sandbox, ובמחשב מקומי הבדיקות יכולות לגשת לכל דבר
[ "$CLAUDE_CODE_REMOTE" = "true" ] || exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 2

# הבדיקות עברו — אפשר לעצור
if bash scripts/check.sh > /tmp/check.log 2>&1 < /dev/null; then
  rm -f /tmp/check.tries; exit 0
fi

# אחרי שלושה ניסיונות כושלים — לתת ל-Claude לעצור כדי לא להיתקע
echo try >> /tmp/check.tries
if [ "$(wc -l < /tmp/check.tries)" -gt 3 ]; then
  rm -f /tmp/check.tries
  echo '{"systemMessage": "scripts/check.sh is still failing after three tries"}'
  exit 0
fi

# להראות ל-Claude מה נכשל ולהחזיר אותו לעבודה
echo "scripts/check.sh failed:" >&2
tail -n 80 /tmp/check.log | tail -c 8000 >&2
echo "If a check is wrong or you can't reach something, don't work around it. Say what's blocking you." >&2
echo "Checks failed"
exit 2
