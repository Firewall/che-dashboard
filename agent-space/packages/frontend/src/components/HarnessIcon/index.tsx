/*
 * Copyright (c) 2018-2025 Red Hat, Inc.
 * This program and the accompanying materials are made
 * available under the terms of the Eclipse Public License 2.0
 * which is available at https://www.eclipse.org/legal/epl-2.0/
 *
 * SPDX-License-Identifier: EPL-2.0
 *
 * Contributors:
 *   Red Hat, Inc. - initial API and implementation
 */

import { TerminalIcon } from '@patternfly/react-icons';
import React from 'react';

export type Props = {
  providerId: string;
  size?: number;
};

/** Brand icon for each supported CLI agent harness provider. */
export function HarnessIcon({ providerId, size = 16 }: Props): React.ReactElement {
  const style: React.CSSProperties = {
    display: 'inline-block',
    verticalAlign: '-0.125em',
    flexShrink: 0,
  };

  switch (providerId) {
    case 'anthropic':
      // Claude sunburst mark
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={style}
        >
          <path
            d="M12 2.25l1.35 6.3 4.85-4.3-2.6 5.9 6.15-.15-5.2 3.45 5.2 3.45-6.15-.15 2.6 5.9-4.85-4.3L12 21.75l-1.35-6.3-4.85 4.3 2.6-5.9-6.15.15 5.2-3.45-5.2-3.45 6.15.15-2.6-5.9 4.85 4.3L12 2.25z"
            fill="#D97757"
          />
        </svg>
      );

    case 'openai':
      // OpenAI blossom knot mark
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          style={style}
        >
          <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07zM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5zM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.84 2.79a4.5 4.5 0 0 1-6.13-1.65zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.86-5.84-3.37 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.68zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.31 12.86 6.29 11.7a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68v6.72zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3z" />
        </svg>
      );

    case 'vertex':
      // Google Gemini 4-point star
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={style}
        >
          <defs>
            <linearGradient
              id="gemini-grad"
              x1="2"
              y1="2"
              x2="22"
              y2="22"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="55%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M12 2C12.7 7.6 16.4 11.3 22 12c-5.6.7-9.3 4.4-10 10-.7-5.6-4.4-9.3-10-10 5.6-.7 9.3-4.4 10-10z"
            fill="url(#gemini-grad)"
          />
        </svg>
      );

    case 'opencode':
      // OpenCode nested square frame mark
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={style}
        >
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="2.4" />
          <rect x="8" y="8" width="8" height="8" rx="1" fill="currentColor" opacity="0.5" />
          <rect x="8" y="12" width="8" height="4" rx="0.5" fill="currentColor" />
        </svg>
      );

    case 'kiro':
      // AWS Kiro ghost/spark mark
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={style}
        >
          <path
            d="M12 2.5C7.3 2.5 4 6 4 10.6v8.2c0 1.2 1.3 1.9 2.3 1.2l2.4-1.7c.5-.3 1.1-.3 1.6 0l1 .7c.4.3 1 .3 1.4 0l1-.7c.5-.3 1.1-.3 1.6 0l2.4 1.7c1 .7 2.3 0 2.3-1.2v-8.2C20 6 16.7 2.5 12 2.5z"
            fill="#9046FF"
          />
          <ellipse cx="9.4" cy="10.8" rx="1.2" ry="1.8" fill="#FFFFFF" />
          <ellipse cx="14.6" cy="10.8" rx="1.2" ry="1.8" fill="#FFFFFF" />
        </svg>
      );

    default:
      return <TerminalIcon />;
  }
}
