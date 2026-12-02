import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Platform, StyleSheet, Switch, TextInput, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Avatar } from '@/components/post-item';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Fonts, Radius, Space, Stroke } from '@/constants/theme';
import { useApp } from '@/hooks/use-app';
import { useColors } from '@/hooks/use-colors';
import type { CodeFlow } from '@/lib/backend';
import { registerReplyPush } from '@/lib/push';

const SYNC_LABEL = { off: 'Not synced yet', syncing: 'Syncing…', synced: '✓ Synced', error: 'Sync failed, will retry' } as const;

/** Accounts & sync, transfer codes, reply alerts and the people you've blocked. */
export default function AccountScreen() {
  const c = useColors();
  const app = useApp();
  const blocked = Object.entries(app.blocked).sort((a, b) => b[1].at.localeCompare(a[1].at));
  const hiddenCount = Object.keys(app.hidden).length;

  return (
    <Screen safeTop={false}>
      <Text variant="display" style={{ fontSize: 38, lineHeight: 38, marginBottom: Space.lg }}>
        Account & safety
      </Text>

      <Section title="Your account" />
      <Card style={{ gap: Space.md }}>{app.accounts ? <EmailAccount /> : <DemoAccount />}</Card>

      <Section title="Transfer code" />
      <TransferCard />

      <Section title="Reply alerts" />
      <ReplyAlerts />

      <Section title="Blocked people" />
      <Card style={{ gap: Space.md }}>
        {blocked.length === 0 ? (
          <Text variant="body" tone="textSecondary">
            Nobody blocked. To block someone, tap ··· on one of their posts.
          </Text>
        ) : (
          blocked.map(([id, b]) => (
            <View key={id} style={styles.row}>
              <Avatar name={b.name} size={28} />
              <Text variant="label" style={{ flex: 1 }} numberOfLines={1}>
                {b.name}
              </Text>
              <Button label="Unblock" compact variant="secondary" onPress={() => app.unblock(id)} accessibilityLabel={`Unblock ${b.name}`} />
            </View>
          ))
        )}
        <View style={[styles.divider, { backgroundColor: c.border }]} />
        <View style={styles.row}>
          <Text variant="caption" tone="textSecondary" style={{ flex: 1 }}>
            {hiddenCount ? `${hiddenCount} reported ${hiddenCount === 1 ? 'post is' : 'posts are'} hidden for you.` : 'Posts you report are hidden for you.'}
          </Text>
          {hiddenCount > 0 && <Button label="Show again" compact variant="ghost" onPress={app.unhideAll} />}
        </View>
      </Card>
    </Screen>
  );
}

function DemoAccount() {
  return (
    <>
      <Text variant="label">Demo mode: everything stays on this device</Text>
      <Text variant="body" tone="textSecondary">
        Email sign-in and automatic sync switch on when the app is connected to the live server. Until then, a transfer code moves your
        streak, notes and settings to another phone or browser.
      </Text>
    </>
  );
}

/** Live server: sign in with a 6-digit email code; your profile then syncs to every device. */
function EmailAccount() {
  const c = useColors();
  const app = useApp();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [flow, setFlow] = useState<CodeFlow | null>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; bad?: boolean } | null>(null);
  const input = [styles.input, { color: c.text, borderColor: c.line, backgroundColor: c.background }];
  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    setMsg(null);
    try {
      await fn();
    } catch (e) {
      setMsg({ text: e instanceof Error ? e.message : 'Something went wrong', bad: true });
    } finally {
      setBusy(false);
    }
  };

  if (app.email) {
    return (
      <>
        <Text variant="overline" tone="textSecondary">
          Signed in
        </Text>
        <Text variant="label">{app.email}</Text>
        <Text variant="mono" tone={app.syncState === 'error' ? 'danger' : 'textSecondary'}>
          {SYNC_LABEL[app.syncState]}
        </Text>
        <Text variant="caption" tone="textSecondary">
          Your streak, notes, saved lessons, follows and blocks sync to every device where you sign in with this email.
        </Text>
        <Button label="Sign out" compact variant="secondary" loading={busy} style={{ alignSelf: 'flex-start' }} onPress={() => run(app.signOut)} />
        {msg && (
          <Text variant="caption" tone={msg.bad ? 'danger' : 'success'}>
            {msg.text}
          </Text>
        )}
      </>
    );
  }

  return (
    <>
      <Text variant="label">Keep your progress safe</Text>
      <Text variant="caption" tone="textSecondary">
        Add your email to back up your streak and notes and use them on any device. We send a 6-digit code. No password.
      </Text>
      {!flow ? (
        <>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={c.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            accessibilityLabel="Email"
            style={input}
          />
          <Button
            label="Send code"
            compact
            loading={busy}
            disabled={!/^\S+@\S+\.\S+$/.test(email.trim())}
            style={{ alignSelf: 'flex-start' }}
            onPress={() =>
              run(async () => {
                setFlow(await app.sendCode(email));
              })
            }
          />
        </>
      ) : (
        <>
          <Text variant="body">
            Enter the code we sent to <Text variant="label">{email.trim()}</Text>
            {flow === 'signin' ? '. This email already has an account, so you’ll sign in to it and your progress will be merged.' : '.'}
          </Text>
          <TextInput
            value={code}
            onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 6))}
            placeholder="123456"
            placeholderTextColor={c.textMuted}
            keyboardType="number-pad"
            autoComplete="one-time-code"
            accessibilityLabel="Code from the email"
            style={[input, styles.code]}
          />
          <View style={styles.row}>
            <Button
              label="Verify"
              compact
              loading={busy}
              disabled={code.length !== 6}
              onPress={() =>
                run(async () => {
                  await app.verifyCode(email, code, flow);
                  setMsg({ text: 'You’re signed in. Your progress is synced.' });
                })
              }
            />
            <Button label="Use another email" compact variant="ghost" onPress={() => setFlow(null)} />
          </View>
        </>
      )}
      {msg && (
        <Text variant="caption" tone={msg.bad ? 'danger' : 'success'}>
          {msg.text}
        </Text>
      )}
    </>
  );
}

/** Copy your profile as a code, or paste one from another device. Works in every mode. */
function TransferCard() {
  const c = useColors();
  const app = useApp();
  const [mine, setMine] = useState<string | null>(null);
  const [paste, setPaste] = useState('');
  const [msg, setMsg] = useState<{ text: string; bad?: boolean } | null>(null);
  const input = [styles.input, { color: c.text, borderColor: c.line, backgroundColor: c.background }];

  return (
    <Card style={{ gap: Space.md }}>
      <Text variant="caption" tone="textSecondary">
        A code with your streak, learned days, notes, saved lessons and settings. Paste it on another device to carry everything over.
        Nothing is uploaded.
      </Text>
      <Button
        label={mine ? 'Copied! Copy again' : 'Copy my code'}
        icon="copy-outline"
        compact
        variant="secondary"
        style={{ alignSelf: 'flex-start' }}
        onPress={async () => {
          const code = app.exportCode();
          setMine(code);
          await Clipboard.setStringAsync(code).catch(() => {});
        }}
      />
      {mine && (
        <TextInput
          value={mine}
          editable={Platform.OS === 'web'}
          selectTextOnFocus
          multiline
          numberOfLines={3}
          accessibilityLabel="Your transfer code"
          style={[input, styles.codeBox]}
        />
      )}
      <View style={[styles.divider, { backgroundColor: c.border }]} />
      <Text variant="label">Have a code from another device?</Text>
      <TextInput
        value={paste}
        onChangeText={(t) => {
          setPaste(t);
          setMsg(null);
        }}
        placeholder="SPARK1-…"
        placeholderTextColor={c.textMuted}
        autoCapitalize="none"
        autoCorrect={false}
        multiline
        accessibilityLabel="Paste a transfer code"
        style={[input, styles.codeBox]}
      />
      <Button
        label="Use this code"
        compact
        disabled={!paste.trim()}
        style={{ alignSelf: 'flex-start' }}
        onPress={() => {
          try {
            const added = app.importCode(paste);
            setPaste('');
            setMsg({
              text: `Done. ${added ? `${added} learned ${added === 1 ? 'day' : 'days'} added.` : 'No new learned days, but notes, saves and settings are merged.'} Your name and settings now match the other device.`,
            });
          } catch (e) {
            setMsg({ text: e instanceof Error ? e.message : 'That code didn’t work.', bad: true });
          }
        }}
      />
      {msg && (
        <Text variant="caption" tone={msg.bad ? 'danger' : 'success'} accessibilityLiveRegion="polite">
          {msg.text}
        </Text>
      )}
    </Card>
  );
}

function ReplyAlerts() {
  const c = useColors();
  const app = useApp();
  const [note, setNote] = useState<string | null>(null);
  const NOTES: Record<string, string> = {
    demo: 'Saved. In demo mode new replies show in Activity (the bell on Community); phone notifications need the live server.',
    web: 'Saved. Browsers show new replies in Activity; phone notifications need the phone app.',
    denied: 'Notifications are turned off for Daily Spark in your phone’s settings.',
    'no-project': 'Saved. Phone notifications need an EAS build of the app (see README).',
    error: 'Couldn’t register this phone for notifications. Try again later.',
    ok: 'On. You’ll get a notification when someone replies in a thread you follow.',
  };
  return (
    <Card style={{ gap: Space.sm }}>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text variant="label">Notify me about replies</Text>
          <Text variant="caption" tone="textSecondary">
            In threads you follow. You follow threads you start or reply to.
          </Text>
        </View>
        <Switch
          value={app.settings.replyAlerts}
          onValueChange={async (v) => {
            app.setSettings({ replyAlerts: v });
            setNote(v ? NOTES[await registerReplyPush()] : null);
          }}
          accessibilityLabel="Notify me about replies"
          trackColor={{ true: c.accent, false: c.surfaceAlt }}
          thumbColor={c.line}
        />
      </View>
      {note && (
        <Text variant="caption" tone="textSecondary" accessibilityLiveRegion="polite">
          {note}
        </Text>
      )}
    </Card>
  );
}

function Section({ title }: { title: string }) {
  const c = useColors();
  return (
    <View style={styles.section}>
      <Text variant="title" style={{ fontSize: 22, lineHeight: 24 }}>
        {title}
      </Text>
      <View style={[styles.rule, { backgroundColor: c.line }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  section: { flexDirection: 'row', alignItems: 'center', gap: Space.md, marginTop: Space.xxl, marginBottom: Space.md },
  rule: { flex: 1, height: Stroke.bold },
  row: { flexDirection: 'row', alignItems: 'center', gap: Space.md },
  divider: { height: 1 },
  input: { borderWidth: Stroke.line, borderRadius: Radius.md, paddingHorizontal: Space.md, paddingVertical: 10, fontFamily: Fonts.body, fontSize: 16 },
  code: { fontFamily: Fonts.monoBold, fontSize: 24, letterSpacing: 8 },
  codeBox: { fontFamily: Fonts.mono, fontSize: 12, minHeight: 64, textAlignVertical: 'top' },
});
