import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Alert, AlertDescription } from '@/components/ui/alert.jsx';
import { Separator } from '@/components/ui/separator.jsx';
import { CheckCircle, Download, Mail, Package, Truck, Calendar, FileText } from 'lucide-react';

const OrderConfirmation = ({ orderData, onClose }) => {
  const [emailSent, setEmailSent] = useState(false);

  const handleSendEmail = () => {
    // Simulate sending confirmation email
    setEmailSent(true);
    setTimeout(() => setEmailSent(false), 3000);
  };

  const handleDownloadInvoice = () => {
    // Generate and download invoice (simulation)
    const invoiceData = {
      orderId: orderData.orderId,
      date: new Date(orderData.timestamp).toLocaleDateString(),
      customer: orderData.customerInfo,
      items: orderData.cart,
      total: orderData.total
    };
    
    // In a real implementation, you would generate a PDF invoice
    console.log('Downloading invoice:', invoiceData);
    alert('Invoice download started (demo)');
  };

  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 3);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Success Header */}
          <div className="text-center mb-8">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-green-600 mb-2">Order Confirmed!</h2>
            <p className="text-gray-600">
              Thank you for your order. Your research peptides will be processed and shipped shortly.
            </p>
          </div>

          {/* Order Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Order Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="w-5 h-5 mr-2" />
                  Order Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium">Order ID:</span>
                  <span className="font-mono text-sm">{orderData.orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Order Date:</span>
                  <span>{new Date(orderData.timestamp).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Payment Method:</span>
                  <span>Credit Card (****)</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Status:</span>
                  <span className="text-green-600 font-medium">Confirmed</span>
                </div>
              </CardContent>
            </Card>

            {/* Shipping Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Truck className="w-5 h-5 mr-2" />
                  Shipping Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <span className="font-medium">Shipping Address:</span>
                  <div className="text-sm text-gray-600 mt-1">
                    <p>{orderData.customerInfo.name}</p>
                    <p>{orderData.customerInfo.institution}</p>
                    <p>{orderData.customerInfo.address}</p>
                    <p>{orderData.customerInfo.city}, {orderData.customerInfo.state} {orderData.customerInfo.zipCode}</p>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Estimated Delivery:</span>
                  <span className="text-blue-600 font-medium">
                    {estimatedDelivery.toLocaleDateString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Items */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {orderData.cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                    <div>
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-gray-600">
                        Size: {item.size} | Quantity: {item.quantity}
                        {item.isBlend && <span className="ml-2 text-blue-600">(Specialty Blend)</span>}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                      <p className="text-sm text-gray-600">${item.price.toFixed(2)} each</p>
                    </div>
                  </div>
                ))}
                
                <Separator className="my-4" />
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>${orderData.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span>{orderData.total >= 200 ? 'FREE' : '$15.00'}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>${(orderData.total + (orderData.total >= 200 ? 0 : 15)).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Research Information */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Research Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <span className="font-medium">Institution:</span>
                  <span className="ml-2">{orderData.customerInfo.institution}</span>
                </div>
                <div>
                  <span className="font-medium">Research Purpose:</span>
                  <p className="text-sm text-gray-600 mt-1">{orderData.customerInfo.researchPurpose}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Important Information */}
          <Alert className="mb-6">
            <FileText className="h-4 w-4" />
            <AlertDescription>
              <strong>Important:</strong> Your order will include Certificates of Analysis (COA) for all peptides, 
              storage instructions, and handling guidelines. Please ensure proper laboratory storage conditions 
              upon receipt. All products are for research use only.
            </AlertDescription>
          </Alert>

          {/* Next Steps */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                What Happens Next?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-blue-600">1</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Order Processing</h4>
                    <p className="text-sm text-gray-600">Your order will be processed within 24 hours and prepared for shipment.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-blue-600">2</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Quality Control</h4>
                    <p className="text-sm text-gray-600">Each peptide undergoes final quality verification and COA preparation.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-blue-600">3</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Shipping</h4>
                    <p className="text-sm text-gray-600">Your order will be shipped with temperature-controlled packaging and tracking information.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-green-600">4</span>
                  </div>
                  <div>
                    <h4 className="font-medium">Delivery</h4>
                    <p className="text-sm text-gray-600">Estimated delivery: {estimatedDelivery.toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleDownloadInvoice}
              variant="outline"
              className="flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Invoice
            </Button>
            
            <Button
              onClick={handleSendEmail}
              variant="outline"
              className="flex items-center"
              disabled={emailSent}
            >
              <Mail className="w-4 h-4 mr-2" />
              {emailSent ? 'Email Sent!' : 'Email Confirmation'}
            </Button>
            
            <Button
              onClick={onClose}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Continue Shopping
            </Button>
          </div>

          {/* Contact Information */}
          <div className="mt-8 text-center text-sm text-gray-600">
            <p>Questions about your order? Contact us at:</p>
            <p className="font-medium">orders@peptideresearchpro.com | 1-800-PEPTIDE</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;

