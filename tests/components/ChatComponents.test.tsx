import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import ChatInput from '../../src/components/shared/ChatComponents/ChatInput';
import ChatMessage from '../../src/components/shared/ChatComponents/ChatMessage';
import ChatDialog from '../../src/components/Home/Helper/ChatDialog';

const MARKDOWN_REPLY =
  'Please **arrange a dental appointment soon**.\n\n- Rinse with warm salt water\n- Avoid sugary foods\n\n| Sign | Action |\n| --- | --- |\n| Fever | Seek urgent care |';

const expectRenderedMarkdown = (container: HTMLElement): void => {
  expect(container.querySelector('strong')?.textContent).toBe('arrange a dental appointment soon');
  expect(Array.from(container.querySelectorAll('ul li'), (li) => li.textContent)).toEqual([
    'Rinse with warm salt water',
    'Avoid sugary foods',
  ]);
  expect(container.querySelector('td')?.textContent).toBe('Fever');
  expect(container.textContent).not.toContain('**');
};

vi.stubGlobal('ResizeObserver', class {
  observe() {}
  disconnect() {}
  unobserve() {}
});

describe('ChatInput', () => {
  test('clicking send calls onSend without the click event', async () => {
    const onSend = vi.fn();
    render(
      <ChatInput
        value="Patient has molar pain"
        onChange={() => {}}
        onSend={onSend}
        onKeyPress={() => {}}
        placeholder="Ask"
        isLoading={false}
      />,
    );

    await userEvent.click(screen.getByRole('button'));

    // sendMessage(messageContent?) would otherwise receive the event as the message
    expect(onSend).toHaveBeenCalledWith();
  });
});

describe('ChatMessage', () => {
  test('streaming indicator is valid phrasing content inside the message paragraph', () => {
    const { container } = render(
      <ChatMessage
        message={{ id: 1, type: 'ai', content: 'Hello', timestamp: new Date(), isStreaming: true }}
        aiAvatar="AI"
      />,
    );

    expect(container.querySelector('[role="progressbar"]')).not.toBeNull();
    expect(container.querySelector('p div')).toBeNull();
  });

  test('renders AI replies as Markdown', () => {
    const { container } = render(
      <ChatMessage
        message={{ id: 1, type: 'ai', content: MARKDOWN_REPLY, timestamp: new Date() }}
        aiAvatar="AI"
      />,
    );

    expectRenderedMarkdown(container);
  });

  test('shows user messages literally', () => {
    render(
      <ChatMessage
        message={{ id: 1, type: 'user', content: 'is **this** bold?', timestamp: new Date() }}
        aiAvatar="AI"
      />,
    );

    expect(screen.getByText('is **this** bold?')).toBeInTheDocument();
  });

  test('does not render raw HTML from AI replies', () => {
    const { container } = render(
      <ChatMessage
        message={{ id: 1, type: 'ai', content: 'Hi <img src=x onerror=alert(1)>', timestamp: new Date() }}
        aiAvatar="AI"
      />,
    );

    expect(container.querySelector('img')).toBeNull();
  });

  test('opens AI links in a new tab and drops unsafe links and images', () => {
    const { container } = render(
      <ChatMessage
        message={{
          id: 1,
          type: 'ai',
          content: '[site](https://example.com) [bad](javascript:alert(1)) ![pic](https://example.com/x.png)',
          timestamp: new Date(),
        }}
        aiAvatar="AI"
      />,
    );

    const [safe, unsafe] = Array.from(container.querySelectorAll('a'));
    expect(safe?.getAttribute('href')).toBe('https://example.com');
    expect(safe?.getAttribute('target')).toBe('_blank');
    expect(safe?.getAttribute('rel')).toBe('noopener noreferrer');
    expect(unsafe?.getAttribute('href') ?? '').toBe('');
    expect(container.querySelector('img')).toBeNull();
  });
});

describe('ChatDialog', () => {
  const renderDialog = (text: string, sender: 'user' | 'bot', extra: { error?: boolean; isStreaming?: boolean } = {}) =>
    render(
      <ChatDialog
        isOpen
        messages={[{ id: '1', sender, text, timestamp: new Date(), ...extra }]}
        chatState={{ isLoading: false, error: null, hasError: false }}
        inputValue=""
        onClose={() => {}}
        onInputChange={() => {}}
        onSubmit={() => {}}
        onClearError={() => {}}
      />,
    );

  test('renders bot replies as Markdown', () => {
    const { container } = renderDialog(MARKDOWN_REPLY, 'bot');

    expectRenderedMarkdown(container);
  });

  test('shows user messages literally', () => {
    renderDialog('is **this** bold?', 'user');

    expect(screen.getByText('is **this** bold?')).toBeInTheDocument();
  });

  test('shows bot error messages literally', () => {
    renderDialog('Sorry, **failed**', 'bot', { error: true });

    expect(screen.getByText('Sorry, **failed**')).toBeInTheDocument();
  });

  test('shows a placeholder while the bot reply is still empty', () => {
    renderDialog('', 'bot', { isStreaming: true });

    expect(screen.getByText('Thinking…')).toBeInTheDocument();
  });
});
