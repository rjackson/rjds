import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

import {
  Alert,
  type AlertsVariant,
  Anchor,
  Button,
  Checkbox,
  DescriptionList,
  DescriptionListItem,
  H2,
  H3,
  H4,
  H5,
  Header,
  Input,
  Panel,
  Pill,
  Radio,
  Section,
  SegmentedControl,
  SegmentedControlItem,
  Select,
  SingleColumnLayout,
  Textarea,
  UnorderedList,
} from '../src';

const App = () => {
  const [darkMode, setDarkMode] = useState(
    new URLSearchParams(location.search).has('dark')
  );
  const [activeTab, setActiveTab] = useState<'overview' | 'details'>(
    'overview'
  );
  const [checked, setChecked] = useState(true);
  const [radioValue, setRadioValue] = useState<'a' | 'b'>('a');
  return (
    <div className={darkMode ? 'dark' : ''}>
      <SingleColumnLayout
        header={
          <Header className="text-center">
            <h1>Single column layout header</h1>
          </Header>
        }
        footer={
          <footer>
            <p>I am a footer</p>
          </footer>
        }
      >
        <Section>
          <Panel className="flex flex-col space-y-4">
            {(
              ['success', 'info', 'warning', 'error'] satisfies AlertsVariant[]
            ).map((variant) => (
              <Alert key={variant} variant={variant}>
                I am an alert of {variant} proportions
              </Alert>
            ))}
            <Anchor href="https://google.com" target="_blank">
              Anchor link
            </Anchor>
            <Button onClick={() => setDarkMode((current) => !current)}>
              Button (no variant specified)
            </Button>
            <Button
              variant="primary"
              onClick={() => setDarkMode((current) => !current)}
            >
              Button (primary)
            </Button>
            <Button
              variant="secondary"
              onClick={() => setDarkMode((current) => !current)}
            >
              Button (secondary)
            </Button>
            <DescriptionList>
              <DescriptionListItem title="An entry with a title">
                How good is that?
              </DescriptionListItem>
              <DescriptionListItem
                title="An entry with a title element"
                titleElement={<strong>An entry with a title element</strong>}
              >
                How good is that?
              </DescriptionListItem>
            </DescriptionList>
            <H2>H2 Heading</H2>
            <H3>H3 Heading</H3>
            <H3 align="left">H3 Heading (left-aligned)</H3>
            <H4>H4 Heading</H4>
            <H5>H5 Heading</H5>
            <SegmentedControl aria-label="Example tabs">
              <SegmentedControlItem
                active={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
              >
                Overview
              </SegmentedControlItem>
              <SegmentedControlItem
                active={activeTab === 'details'}
                onClick={() => setActiveTab('details')}
              >
                Details
              </SegmentedControlItem>
            </SegmentedControl>
            <div className="flex flex-wrap gap-2">
              <Pill>Default pill</Pill>
              <Pill className="bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-100">
                Custom variant pill
              </Pill>
            </div>
            <Input placeholder="Input element" />
            <div className="flex items-center gap-2">
              <Input className="w-24" placeholder="w-24" />
              <Select className="w-auto">
                <option value="">Auto width</option>
                <option value="1">Option 2</option>
              </Select>
            </div>
            <Select>
              <option value="">Option 1</option>
              <option value="1">Option 2</option>
              <option value="2">Option 3</option>
              <option value="3">Option 4</option>
            </Select>
            <Textarea placeholder="Textarea element" rows={3} />
            <div className="flex flex-wrap items-center gap-4">
              <Checkbox
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
              >
                Checked option
              </Checkbox>
              <Radio
                name="example-radio"
                value="a"
                checked={radioValue === 'a'}
                onChange={() => setRadioValue('a')}
              >
                Radio A
              </Radio>
              <Radio
                name="example-radio"
                value="b"
                checked={radioValue === 'b'}
                onChange={() => setRadioValue('b')}
              >
                Radio B
              </Radio>
            </div>
            <UnorderedList>
              <li>One list item</li>
              <li>Two list items</li>
              <li>Three list items</li>
              <li>Four list items</li>
            </UnorderedList>
          </Panel>
        </Section>
      </SingleColumnLayout>
    </div>
  );
};

// Start in dark mode with ?dark, for screenshots
const root = createRoot(document.getElementById('root')!);
root.render(<App />);
