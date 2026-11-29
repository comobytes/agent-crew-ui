import { useState, type ReactNode } from 'react';
import { FolderOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { styled } from 'styled-components';
import {
  ActionMenu, Badge, Banner, BoardSkeleton, Breadcrumb, BranchName, Button, ButtonGroup, Card, CardSkeleton, Checkbox, Chip, CHIP_TONES, CodeBlock,
  COLOR, ConfirmButton, CostTag, DiffStat, EmptyChart, EmptyState, FilterPills, FormRow, IconButton, InlineEmpty, InlineError, Input, Kbd, KeyValue, Kpi,
  KpiGrid, KpiSkeleton, LanguageBar, ListRow, ListRows, ListSkeleton, Modal, PageHeader, PageSkeleton, PageTabs, PanelSkeleton, Pill, ProgressBar,
  SearchInput, SectionTitle, Segmented, Select, SkeletonBlock, StatusDot, StatusTag, SubTabPanels, SubTabs, Switch, Textarea, useSubTabsId, useToast,
  type ChipTone, type ThemeMode,
} from '../src/index';

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`;
const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;
const Demo = styled.div`
  display: grid;
  grid-template-columns: 180px minmax(0, 1fr);
  gap: 16px;
  padding: 14px 0;
  border-top: 1px solid ${COLOR.lineSoft};
  @media (max-width: 700px) { grid-template-columns: minmax(0, 1fr); }
  & > h3 { margin: 0; font-size: 13px; }
`;
const Narrow = styled.div`max-width: 420px;`;

const Item = ({ name, children }: { name: string; children: ReactNode }) => (
  <Demo>
    <h3>{name}</h3>
    <div>{children}</div>
  </Demo>
);

type GalleryProps = {
  mode: ThemeMode;
  onMode: (mode: ThemeMode) => void;
};

export const Gallery = ({ mode, onMode }: GalleryProps) => {
  const toast = useToast();
  const tabsId = useSubTabsId();
  const [page, setPage] = useState('projects');
  const [sub, setSub] = useState('overview');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState<'form' | 'confirm' | null>(null);
  const close = () => setModal(null);

  return (
    <>
      <PageHeader command="agent-crew --components" title="Components" description="The base pieces every page is built from.">
        <Segmented
          aria-label="Theme"
          options={['dark', 'light']}
          value={mode}
          onChange={(v) => onMode(v as ThemeMode)}
        />
      </PageHeader>

      <Card title="buttons">
        <Item name="Kinds">
          <Row>
            {(['primary', 'default', 'outline', 'danger', 'amber', 'link', 'text'] as const).map((k) => <Button key={k} kind={k}>{k}</Button>)}
            <Button kind="primary" disabled>disabled</Button>
            <Button busy>saving</Button>
          </Row>
        </Item>
        <Item name="Sizes and key hints">
          <Row>
            <Button size="small">small</Button>
            <Button>default</Button>
            <Button size="large" kind="primary" icon={<PlusOutlined />}>large primary</Button>
            <Button kind="primary" shortcut="N">new task</Button>
            <Button shortcut="/">search</Button>
          </Row>
        </Item>
        <Item name="Icon, confirm, group">
          <Row>
            <IconButton label="Refresh" icon={<ReloadOutlined />} />
            <ActionMenu
              label="Actions for agent-crew"
              actions={[{ key: 'open', label: 'open in editor', onSelect: () => undefined }, { type: 'divider' }, { key: 'rm', label: 'remove from list', danger: true, onSelect: () => undefined }]}
            />
            <ConfirmButton armedLabel="click again to remove" onConfirm={() => void toast.success('removed')}>remove</ConfirmButton>
            <ButtonGroup>
              <Button>scan folder</Button>
              <Button kind="primary">add project</Button>
            </ButtonGroup>
          </Row>
        </Item>
      </Card>

      <Card title="chips · tags · status">
        <Item name="Chip tones"><Row>{(Object.keys(CHIP_TONES) as ChipTone[]).map((t) => <Chip key={t} tone={t}>{t}</Chip>)}</Row></Item>
        <Item name="Pill and StatusTag">
          <Row>
            {(['default', 'ok', 'warn', 'bad', 'run'] as const).map((t) => <Pill key={t} tone={t}>{t}</Pill>)}
            {(['running', 'awaiting_approval', 'done', 'failed', 'waiting_input', 'idle'] as const).map((s) => <StatusTag key={s} status={s} />)}
          </Row>
        </Item>
        <Item name="CostTag, Badge, Kbd">
          <Row>
            <CostTag value={1.46} />
            <CostTag value={2.89} label="today" large />
            <Badge>v1.1.0</Badge>
            <Badge tone="accent">enabled</Badge>
            <Kbd>⌘N</Kbd>
            <Kbd>esc</Kbd>
          </Row>
        </Item>
        <Item name="StatusDot">
          <Row>
            <StatusDot tone="live">live</StatusDot>
            <StatusDot tone="running">running</StatusDot>
            <StatusDot tone="attention">needs you</StatusDot>
            <StatusDot tone="failed">failed</StatusDot>
            <StatusDot tone="idle">idle</StatusDot>
          </Row>
        </Item>
        <Item name="LanguageBar"><Narrow><LanguageBar languages={[{ name: 'TypeScript', pct: 61 }, { name: 'JavaScript', pct: 30 }, { name: 'CSS', pct: 9 }]} /></Narrow></Item>
      </Card>

      <Card title="titles · tabs">
        <Item name="SectionTitle">
          <Stack>
            <SectionTitle title="pipeline" flags={{ workflow: 'default', 'max-rounds': 4 }} />
            <SectionTitle large title="skills" flags={{ 'user-scope': '' }} />
          </Stack>
        </Item>
        <Item name="Card header">
          <Card title="work branches" flags={{ worktrees: '' }} actions={<Button>clean merged (2)</Button>} />
        </Item>
        <Item name="PageTabs">
          <PageTabs label="Main" active={page} onSelect={setPage} tabs={[{ key: 'overview', label: 'overview' }, { key: 'projects', label: 'projects', isNew: true }, { key: 'run', label: 'run' }]} />
        </Item>
        <Item name="SubTabs">
          <SubTabs label="Project views" idBase={tabsId} active={sub} onSelect={setSub} tabs={[{ key: 'overview', label: 'overview' }, { key: 'setup', label: 'setup' }, { key: 'sessions', label: 'sessions', count: 5 }]} />
          <SubTabPanels idBase={tabsId} active={sub} panels={['overview', 'setup', 'sessions'].map((k) => ({ key: k, children: `The ${k} panel.` }))} />
        </Item>
        <Item name="Breadcrumb"><Breadcrumb items={[{ label: 'projects', href: '#' }, { label: 'agent-crew', href: '#' }, { label: 'config' }]} /></Item>
      </Card>

      <Card title="inputs">
        <Item name="Text">
          <Row>
            <Narrow><Input aria-label="Name" defaultValue="agent-crew" /></Narrow>
            <Narrow><Input aria-label="Invalid example" status="error" aria-invalid defaultValue="invalid" /></Narrow>
          </Row>
        </Item>
        <Item name="Search, select, textarea">
          <Stack>
            <Narrow><SearchInput value={query} onValue={setQuery} hint="/" placeholder="search projects, paths, languages" /></Narrow>
            <Row><Select aria-label="Branch" defaultValue="master" options={[{ value: 'master' }, { value: 'develop' }]} popupMatchSelectWidth={200} /></Row>
            <Narrow><Textarea aria-label="Hint" placeholder="hint for the detect agent…" /></Narrow>
          </Stack>
        </Item>
        <Item name="Switch and checkbox">
          <Row>
            <Switch aria-label="Notifications" defaultChecked />
            <Switch aria-label="Sounds" />
            <Checkbox defaultChecked>Show archived</Checkbox>
            <Checkbox>Show hidden</Checkbox>
          </Row>
        </Item>
        <Item name="Segmented"><Segmented aria-label="Range" options={['7d', '14d', '30d']} defaultValue="7d" /></Item>
        <Item name="FilterPills">
          <FilterPills label="Filter projects" value={filter} onChange={setFilter} clearTo="all" options={[{ value: 'all', label: 'all', count: 5 }, { value: 'running', label: 'running', count: 1 }, { value: 'drift', label: 'drift', count: 0 }]} />
        </Item>
        <Item name="FormRow">
          <Stack>
            <FormRow label="runtime" hint="checked against this machine: 22.11 ✓">{(field) => <Input {...field} defaultValue="node >=22" />}</FormRow>
            <FormRow label="config" error={'line 3: expected "key: value", found "test npm test"'}>{(field) => <Input {...field} defaultValue="test npm test" />}</FormRow>
          </Stack>
        </Item>
      </Card>

      <Card title="modal · menu · toast">
        <Item name="Modal and toast">
          <Row>
            <Button onClick={() => setModal('form')}>add a plugin…</Button>
            <Button kind="danger" onClick={() => setModal('confirm')}>remove worktrees…</Button>
            <Button onClick={() => void toast.success('agent-crew.config saved')}>success toast</Button>
            <Button onClick={() => void toast.error('could not read the folder')}>error toast</Button>
          </Row>
          <Modal title="Add a plugin" open={modal === 'form'} onCancel={close} onOk={close} okText="Install">
            <p>Install from a git repository or a local folder.</p>
            <Input aria-label="Repository or folder" placeholder="https://github.com/owner/plugin.git" />
          </Modal>
          <Modal title="Remove 6 worktrees?" size="confirm" danger open={modal === 'confirm'} onCancel={close} onOk={close} okText="Remove all 6">
            <p>They have no changes and are not running. The branches stay in git.</p>
          </Modal>
        </Item>
      </Card>

      <Card title="feedback">
        <Item name="Banner">
          <Stack>
            <Banner tone="warn" title="2 things changed since this config was written" actions={<><Button kind="amber">review changes</Button><Button>ignore</Button></>}>npm run test:unit is gone from package.json</Banner>
            <Banner tone="bad" title="test failed in the throwaway worktree" actions={<Button>show log</Button>}>ModuleNotFoundError: No module named cv2</Banner>
            <Banner tone="info" title="scan finished" actions={<Button>add all</Button>}>3 folders found on this machine</Banner>
          </Stack>
        </Item>
        <Item name="EmptyState">
          <Narrow>
            <EmptyState icon={<FolderOutlined />} command="agent-crew --projects" title="Add your first project" help="Pick a folder with code. The detect agent finds how to build and test it." action={<Button kind="primary" size="large">choose a folder</Button>} />
          </Narrow>
        </Item>
        <Item name="Inline and chart empty">
          <Stack>
            <Card title="cost_per_model"><InlineEmpty>Appears after your first run.</InlineEmpty></Card>
            <Card title="cost_per_day"><EmptyChart labels={['11-23', '11-25', '11-27', 'today']}>No spend in the last 7 days.</EmptyChart></Card>
          </Stack>
        </Item>
        <Item name="Progress and error">
          <Stack>
            <ProgressBar done={3} total={7} unit="steps" />
            <InlineError>line 3: expected "key: value", found "test npm test"</InlineError>
          </Stack>
        </Item>
      </Card>

      <Card title="data display">
        <Item name="Kpi">
          <KpiGrid>
            <Kpi label="projects" value="5" />
            <Kpi label="running" value="1" tone="cyan" detail="in 1 project" />
            <Kpi label="need setup" value="4" tone="violet" />
          </KpiGrid>
        </Item>
        <Item name="List rows">
          <ListRows label="Sessions">
            <ListRow name="AGE-46: Projects tab" onOpen={() => undefined} status={<StatusTag status="done" />} meta="interactive · 14h" actions={<CostTag value={0.47} />} />
            <ListRow name="project-page" status={<StatusTag status="failed" />} meta="interactive · 14h" actions={<CostTag value={0.76} />} />
          </ListRows>
        </Item>
        <Item name="Key-value, diff, branch">
          <Stack>
            <KeyValue items={[{ label: 'runtime', value: 'Node 22.11 ✓' }, { label: 'package manager', value: 'npm 10.9 ✓' }]} />
            <Row><DiffStat added={1204} removed={38} files={9} /><BranchName name="agent/age-34-sentry-plugin" /></Row>
          </Stack>
        </Item>
        <Item name="CodeBlock"><Narrow><CodeBlock label="agent-crew.config" language="yaml" highlight={4} code={'commands:\n  build: npm run build:web\n  test: npm test\n  lint: npm run lint\n  dev: npm run dev'} /></Narrow></Item>
      </Card>

      <Card title="loading">
        <Item name="Blocks"><Row><SkeletonBlock width={120} /><SkeletonBlock width={220} /><SkeletonBlock width={64} height={24} shape="control" /></Row></Item>
        <Item name="PageSkeleton"><PageSkeleton><KpiSkeleton /><CardSkeleton chart={100} /></PageSkeleton></Item>
        <Item name="ListSkeleton"><ListSkeleton /></Item>
        <Item name="BoardSkeleton"><BoardSkeleton titles={['todo', 'doing', 'done']} /></Item>
        <Item name="PanelSkeleton"><Narrow><PanelSkeleton block={60} /></Narrow></Item>
      </Card>
    </>
  );
};
