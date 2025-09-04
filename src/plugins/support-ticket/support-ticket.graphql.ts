import gql from 'graphql-tag';


export const supportTicketAdminApiExtensions = gql `
type SupportTicket implements Node {
id: ID!
createdAt: DateTime!
updatedAt: DateTime!
subject: String!
message: String!
status: String!
priority: String!
customer: Customer
createdBy: Administrator
}


input CreateSupportTicketInput {
subject: String!
message: String!
priority: String
status: String
customerId: ID
}


input UpdateSupportTicketInput {
id: ID!
subject: String
message: String
priority: String
status: String
}


extend type Query {
supportTickets: [SupportTicket!]!
supportTicket(id: ID!): SupportTicket
}


extend type Mutation {
createSupportTicket(input: CreateSupportTicketInput!): SupportTicket!
updateSupportTicket(input: UpdateSupportTicketInput!): SupportTicket!
}
`;