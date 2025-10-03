import mongoose, { Document, Schema } from 'mongoose';

export interface IUserData {
  userId: string;
  products: any[];
  suppliers: any[];
  purchaseOrders: any[];
  alerts: any[];
  salesOrders: any[];
  invoices: any[];
  shipments: any[];
  vendorPayments: any[];
  bills: any[];
  serialNumbers: any[];
  batches: any[];
}

export interface IUser extends Document {
  auth0Id: string;
  email: string;
  data: IUserData;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    auth0Id: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    data: {
      userId: { type: String, required: true },
      products: { type: [], default: [] },
      suppliers: { type: [], default: [] },
      purchaseOrders: { type: [], default: [] },
      alerts: { type: [], default: [] },
      salesOrders: { type: [], default: [] },
      invoices: { type: [], default: [] },
      shipments: { type: [], default: [] },
      vendorPayments: { type: [], default: [] },
      bills: { type: [], default: [] },
      serialNumbers: { type: [], default: [] },
      batches: { type: [], default: [] },
    },
  },
  { timestamps: true }
);

// Create indexes for better performance
userSchema.index({ auth0Id: 1 });
userSchema.index({ email: 1 });

export default mongoose.model<IUser>('User', userSchema);
