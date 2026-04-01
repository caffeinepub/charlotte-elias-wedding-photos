/* eslint-disable */

// @ts-nocheck

import { IDL } from '@icp-sdk/core/candid';

const Submission = IDL.Record({
  'name': IDL.Text,
  'link': IDL.Text,
});

export const idlService = IDL.Service({
  'addSubmission': IDL.Func([IDL.Text, IDL.Text], [], []),
  'getSubmissions': IDL.Func([], [IDL.Vec(Submission)], ['query']),
});

export const idlInitArgs = [];

export const idlFactory = ({ IDL }) => {
  const Submission = IDL.Record({
    'name': IDL.Text,
    'link': IDL.Text,
  });
  return IDL.Service({
    'addSubmission': IDL.Func([IDL.Text, IDL.Text], [], []),
    'getSubmissions': IDL.Func([], [IDL.Vec(Submission)], ['query']),
  });
};

export const init = ({ IDL }) => { return []; };
