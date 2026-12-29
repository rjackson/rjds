import { act, createRef, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import {
  Alert,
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
  inputClasses,
  Panel,
  Pill,
  Radio,
  Section,
  SegmentedControl,
  SegmentedControlItem,
  segmentedControlItemClasses,
  Select,
  SingleColumnLayout,
  Textarea,
  UnorderedList,
} from '../src';

// Tell React this is a test environment, so act() works without warnings
(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;

function render(element: ReactNode): HTMLDivElement {
  container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(element);
  });
  return container;
}

afterEach(() => {
  container.remove();
});

describe('components', () => {
  it('render their elements with children', () => {
    const el = render(
      <SingleColumnLayout header={<Header>Header</Header>} footer={<p>Foot</p>}>
        <Section as="main">
          <Panel>
            <H2>H2</H2>
            <H3>H3</H3>
            <H4>H4</H4>
            <H5>H5</H5>
            <Alert variant="warning">Alert</Alert>
            <UnorderedList>
              <li>Item</li>
            </UnorderedList>
            <DescriptionList>
              <DescriptionListItem title="Term">Detail</DescriptionListItem>
            </DescriptionList>
          </Panel>
        </Section>
      </SingleColumnLayout>
    );

    expect(el.querySelector('header')?.textContent).toBe('Header');
    expect(el.querySelector('main')).not.toBeNull();
    for (const tag of ['h2', 'h3', 'h4', 'h5']) {
      expect(el.querySelector(tag)?.textContent).toBe(tag.toUpperCase());
    }
    expect(el.querySelector('dt')?.textContent).toBe('Term');
    expect(el.querySelector('dd')?.textContent).toBe('Detail');
  });

  it('merge custom class names with their own', () => {
    const el = render(<Panel className="custom">Panel</Panel>);
    const panel = el.firstElementChild;
    expect(panel?.classList.contains('custom')).toBe(true);
    expect(panel?.classList.contains('rounded-md')).toBe(true);
  });

  it('forward refs to form elements and links', () => {
    const anchor = createRef<HTMLAnchorElement>();
    const button = createRef<HTMLButtonElement>();
    const input = createRef<HTMLInputElement>();
    const select = createRef<HTMLSelectElement>();
    const textarea = createRef<HTMLTextAreaElement>();
    const checkbox = createRef<HTMLInputElement>();
    const radio = createRef<HTMLInputElement>();

    render(
      <>
        <Anchor ref={anchor} href="#">
          Link
        </Anchor>
        <Button ref={button} variant="primary">
          Button
        </Button>
        <Input ref={input} aria-label="Input" />
        <Select ref={select} aria-label="Select">
          <option>Option</option>
        </Select>
        <Textarea ref={textarea} aria-label="Textarea" />
        <Checkbox ref={checkbox}>Check</Checkbox>
        <Radio ref={radio} name="choice" value="a">
          Option A
        </Radio>
      </>
    );

    expect(anchor.current).toBeInstanceOf(HTMLAnchorElement);
    expect(button.current).toBeInstanceOf(HTMLButtonElement);
    expect(input.current).toBeInstanceOf(HTMLInputElement);
    expect(select.current).toBeInstanceOf(HTMLSelectElement);
    expect(textarea.current).toBeInstanceOf(HTMLTextAreaElement);
    expect(checkbox.current).toBeInstanceOf(HTMLInputElement);
    expect(radio.current).toBeInstanceOf(HTMLInputElement);
  });

  it('gives Input bg-white and avoids w-full specificity collisions', () => {
    expect(inputClasses).toContain('bg-white');
    expect(inputClasses).toContain('w-full');

    const el = render(
      <>
        <Input aria-label="Default" />
        <Input aria-label="Fixed" className="w-24" />
        <Input aria-label="Auto" className="w-auto" />
        <Input aria-label="Responsive" className="sm:w-48 max-w-xs" />
        <Input aria-label="OptOut" fullWidth={false} />
      </>
    );

    const [def, fixed, auto, responsive, optOut] = el.querySelectorAll('input');
    expect(def.classList.contains('bg-white')).toBe(true);
    expect(def.classList.contains('w-full')).toBe(true);

    expect(fixed.classList.contains('w-24')).toBe(true);
    expect(fixed.classList.contains('w-full')).toBe(false);

    expect(auto.classList.contains('w-auto')).toBe(true);
    expect(auto.classList.contains('w-full')).toBe(false);

    expect(responsive.classList.contains('w-full')).toBe(true);
    expect(responsive.classList.contains('sm:w-48')).toBe(true);

    expect(optOut.classList.contains('w-full')).toBe(false);
  });

  it('renders Select with a CSS grid wrapper and inline SVG chevron', () => {
    const el = render(
      <>
        <Select aria-label="Full">
          <option value="1">One</option>
        </Select>
        <Select aria-label="Narrow" className="w-40">
          <option value="1">One</option>
        </Select>
      </>
    );

    const wrappers = el.querySelectorAll('span');
    expect(wrappers).toHaveLength(2);

    const fullWrapper = wrappers[0];
    const fullSelect = fullWrapper.querySelector('select');
    const chevron = fullWrapper.querySelector('svg');

    expect(fullWrapper.classList.contains('grid')).toBe(true);
    expect(fullWrapper.classList.contains('w-full')).toBe(true);
    expect(fullSelect?.classList.contains('appearance-none')).toBe(true);
    expect(fullSelect?.classList.contains('col-start-1')).toBe(true);
    expect(fullSelect?.classList.contains('row-start-1')).toBe(true);
    expect(fullSelect?.classList.contains('cursor-pointer')).toBe(true);
    expect(fullSelect?.classList.contains('bg-white')).toBe(true);
    expect(fullSelect?.classList.contains('pr-8')).toBe(true);
    expect(fullSelect?.classList.contains('w-full')).toBe(true);
    expect(chevron?.getAttribute('aria-hidden')).toBe('true');
    expect(chevron?.classList.contains('pointer-events-none')).toBe(true);
    expect(chevron?.classList.contains('justify-self-end')).toBe(true);

    const narrowWrapper = wrappers[1];
    const narrowSelect = narrowWrapper.querySelector('select');
    expect(narrowWrapper.classList.contains('inline-grid')).toBe(true);
    expect(narrowSelect?.classList.contains('w-40')).toBe(true);
    expect(narrowSelect?.classList.contains('w-full')).toBe(false);
  });

  it('supports align prop on H2, H3, H4, and H5', () => {
    const el = render(
      <>
        <H2>Center 2</H2>
        <H2 align="left">Left 2</H2>
        <H3>Center 3</H3>
        <H3 align="left">Left 3</H3>
        <H4>Center 4</H4>
        <H4 align="left">Left 4</H4>
        <H5>Center 5</H5>
        <H5 align="left">Left 5</H5>
      </>
    );

    for (const tag of ['h2', 'h3', 'h4', 'h5']) {
      const [centered, left] = el.querySelectorAll(tag);
      expect(centered.classList.contains('text-center')).toBe(true);
      expect(centered.classList.contains('text-left')).toBe(false);
      expect(left.classList.contains('text-left')).toBe(true);
      expect(left.classList.contains('text-center')).toBe(false);
    }
  });

  it('supports maxWidth and optional header/footer on SingleColumnLayout', () => {
    const el = render(
      <SingleColumnLayout maxWidth="max-w-7xl">
        <p>Wide content</p>
      </SingleColumnLayout>
    );

    const outer = el.firstElementChild;
    const inner = outer?.firstElementChild;
    expect(outer?.children).toHaveLength(1);
    expect(inner?.classList.contains('max-w-7xl')).toBe(true);
    expect(inner?.classList.contains('max-w-3xl')).toBe(false);
    expect(inner?.textContent).toBe('Wide content');
  });

  it('renders Textarea styled like Input', () => {
    const el = render(
      <>
        <Textarea aria-label="Notes" rows={4} />
        <Textarea aria-label="Compact" className="w-64" />
      </>
    );

    const [notes, compact] = el.querySelectorAll('textarea');
    expect(notes.classList.contains('bg-white')).toBe(true);
    expect(notes.classList.contains('w-full')).toBe(true);
    expect(notes.getAttribute('rows')).toBe('4');

    expect(compact.classList.contains('w-64')).toBe(true);
    expect(compact.classList.contains('w-full')).toBe(false);
  });

  it('renders Pill with default colours and supports variant className overrides', () => {
    const el = render(
      <>
        <Pill>Default</Pill>
        <Pill className="text-xs ml-2">Small</Pill>
        <Pill className="bg-amber-100 text-amber-900">Warning</Pill>
      </>
    );

    const [def, small, warning] = el.querySelectorAll('span');
    expect(def.classList.contains('rounded-full')).toBe(true);
    expect(def.classList.contains('bg-indigo-100')).toBe(true);
    expect(def.classList.contains('text-indigo-900')).toBe(true);
    expect(def.classList.contains('dark:bg-fuchsia-100')).toBe(true);
    expect(def.classList.contains('dark:text-fuchsia-900')).toBe(true);

    expect(small.classList.contains('text-xs')).toBe(true);
    expect(small.classList.contains('bg-indigo-100')).toBe(true);
    expect(small.classList.contains('text-indigo-900')).toBe(true);

    expect(warning.classList.contains('bg-amber-100')).toBe(true);
    expect(warning.classList.contains('text-amber-900')).toBe(true);
    expect(warning.classList.contains('bg-indigo-100')).toBe(false);
    expect(warning.classList.contains('text-indigo-900')).toBe(false);
    expect(warning.classList.contains('dark:bg-fuchsia-100')).toBe(false);
    expect(warning.classList.contains('dark:text-fuchsia-900')).toBe(false);
  });

  it('renders Checkbox with accent classes and optional labels', () => {
    const el = render(
      <>
        <Checkbox defaultChecked>Show completed</Checkbox>
        <Checkbox label="Label prop" />
        <Checkbox aria-label="Bare checkbox" />
      </>
    );

    const labels = el.querySelectorAll('label');
    expect(labels).toHaveLength(2);
    expect(labels[0].textContent).toBe('Show completed');
    expect(labels[1].textContent).toBe('Label prop');

    const inputs = el.querySelectorAll('input');
    expect(inputs).toHaveLength(3);
    expect(inputs[0].type).toBe('checkbox');
    expect(inputs[0].classList.contains('accent-indigo-500')).toBe(true);
    expect(inputs[0].classList.contains('dark:accent-fuchsia-500')).toBe(true);
    expect(inputs[2].parentElement).toBe(el);
  });

  it('renders Radio with accent classes and optional labels', () => {
    const el = render(
      <>
        <Radio name="view" value="list" defaultChecked>
          List view
        </Radio>
        <Radio name="view" value="grid" aria-label="Bare radio" />
      </>
    );

    const labels = el.querySelectorAll('label');
    expect(labels).toHaveLength(1);
    expect(labels[0].textContent).toBe('List view');

    const inputs = el.querySelectorAll('input');
    expect(inputs).toHaveLength(2);
    expect(inputs[0].type).toBe('radio');
    expect(inputs[0].classList.contains('accent-indigo-500')).toBe(true);
    expect(inputs[0].classList.contains('dark:accent-fuchsia-500')).toBe(true);
    expect(inputs[1].parentElement).toBe(el);
  });

  it('renders SegmentedControl with buttons, anchors, render props, and class helper', () => {
    const el = render(
      <>
        <SegmentedControl aria-label="Mode">
          <SegmentedControlItem active>Active</SegmentedControlItem>
          <SegmentedControlItem>Inactive</SegmentedControlItem>
        </SegmentedControl>
        <SegmentedControl as="nav" aria-label="Sections" fullWidth={false}>
          <SegmentedControlItem as="a" href="/a" active>
            Link A
          </SegmentedControlItem>
          <SegmentedControlItem
            active={false}
            render={({ children, ...props }) => (
              <a href="/b" {...props}>
                {children}
              </a>
            )}
          >
            Link B
          </SegmentedControlItem>
        </SegmentedControl>
      </>
    );

    const [buttonTrack, navTrack] = el.children;
    expect(buttonTrack.tagName).toBe('DIV');
    expect(buttonTrack.classList.contains('rounded-lg')).toBe(true);
    expect(buttonTrack.classList.contains('bg-gray-200')).toBe(true);
    expect(buttonTrack.classList.contains('dark:bg-gray-800')).toBe(true);

    const [activeBtn, inactiveBtn] = buttonTrack.querySelectorAll('button');
    expect(activeBtn.type).toBe('button');
    expect(activeBtn.getAttribute('aria-pressed')).toBe('true');
    expect(activeBtn.classList.contains('bg-white')).toBe(true);
    expect(activeBtn.classList.contains('shadow-sm')).toBe(true);
    expect(activeBtn.classList.contains('dark:bg-gray-600')).toBe(true);

    expect(inactiveBtn.getAttribute('aria-pressed')).toBe('false');
    expect(inactiveBtn.classList.contains('text-gray-600')).toBe(true);
    expect(inactiveBtn.classList.contains('bg-white')).toBe(false);

    expect(navTrack.tagName).toBe('NAV');
    expect(navTrack.classList.contains('inline-flex')).toBe(true);
    const [linkA, linkB] = navTrack.querySelectorAll('a');
    expect(linkA.getAttribute('aria-current')).toBe('page');
    expect(linkA.classList.contains('bg-white')).toBe(true);
    expect(linkB.getAttribute('aria-current')).toBeNull();
    expect(linkB.textContent).toBe('Link B');
    expect(linkB.classList.contains('text-gray-600')).toBe(true);

    expect(segmentedControlItemClasses(true)).toContain('bg-white');
    expect(segmentedControlItemClasses(false)).toContain('text-gray-600');
  });
});
